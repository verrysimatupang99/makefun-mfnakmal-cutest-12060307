const pngSignature = Uint8Array.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

export interface ArtifactConstraints {
  width: number;
  height: number;
  maxBytes: number;
}

export interface ArtifactInspection {
  format: 'png' | 'jpeg';
  width: number;
  height: number;
  bytes: number;
}

function inspectPng(bytes: Uint8Array): ArtifactInspection {
  if (bytes.length < 45) throw new Error('PNG is too short to be complete');
  for (let i = 0; i < pngSignature.length; i += 1) {
    if (bytes[i] !== pngSignature[i]) throw new Error('PNG signature is missing');
  }
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  if (view.getUint32(8) !== 13 || String.fromCharCode(bytes[12], bytes[13], bytes[14], bytes[15]) !== 'IHDR') {
    throw new Error('PNG does not begin with a valid IHDR chunk');
  }
  const tail = String.fromCharCode(
    bytes[bytes.length - 8],
    bytes[bytes.length - 7],
    bytes[bytes.length - 6],
    bytes[bytes.length - 5],
  );
  if (tail !== 'IEND') throw new Error('PNG is missing its final IEND chunk');
  return {
    format: 'png',
    width: view.getUint32(16),
    height: view.getUint32(20),
    bytes: bytes.length,
  };
}

function inspectJpeg(bytes: Uint8Array): ArtifactInspection {
  if (bytes.length < 8 || bytes[0] !== 0xff || bytes[1] !== 0xd8) {
    throw new Error('JPEG start-of-image marker is missing');
  }
  if (bytes[bytes.length - 2] !== 0xff || bytes[bytes.length - 1] !== 0xd9) {
    throw new Error('JPEG end-of-image marker is missing');
  }

  let offset = 2;
  while (offset + 9 < bytes.length) {
    while (bytes[offset] !== 0xff) offset += 1;
    while (bytes[offset] === 0xff) offset += 1;
    const marker = bytes[offset];
    offset += 1;

    if (marker === 0xd8 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) continue;
    if (marker === 0xda) break;
    if (offset + 2 > bytes.length) break;

    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    const segmentLength = view.getUint16(offset);
    if (segmentLength < 2 || offset + segmentLength > bytes.length) {
      throw new Error('JPEG has a truncated segment');
    }

    const isStartOfFrame =
      (marker >= 0xc0 && marker <= 0xc3) ||
      (marker >= 0xc5 && marker <= 0xc7) ||
      (marker >= 0xc9 && marker <= 0xcb) ||
      (marker >= 0xcd && marker <= 0xcf);
    if (isStartOfFrame) {
      return {
        format: 'jpeg',
        height: view.getUint16(offset + 3),
        width: view.getUint16(offset + 5),
        bytes: bytes.length,
      };
    }
    offset += segmentLength;
  }
  throw new Error('JPEG dimensions could not be found before the scan data');
}

export function inspectImageArtifact(bytes: Uint8Array): ArtifactInspection {
  if (bytes.length >= 2 && bytes[0] === 0xff && bytes[1] === 0xd8) return inspectJpeg(bytes);
  return inspectPng(bytes);
}

export function assertValidImageArtifact(bytes: Uint8Array, constraints: ArtifactConstraints): ArtifactInspection {
  const inspection = inspectImageArtifact(bytes);
  if (inspection.bytes > constraints.maxBytes) {
    throw new Error(`entry image is ${inspection.bytes} bytes, above the ${constraints.maxBytes}-byte cap`);
  }
  if (inspection.width !== constraints.width || inspection.height !== constraints.height) {
    throw new Error(`entry image is ${inspection.width}x${inspection.height}, not ${constraints.width}x${constraints.height}`);
  }
  return inspection;
}
