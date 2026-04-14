import * as mm from 'music-metadata-browser';

export async function parseMusicMetadata(file) {
  try {
    const metadata = await mm.parseBlob(file);
    const { common, format } = metadata;
    
    let pictureUrl = null;
    if (common.picture && common.picture.length > 0) {
      const picture = common.picture[0];
      const blob = new Blob([picture.data], { type: picture.format });
      pictureUrl = URL.createObjectURL(blob);
    }

    return {
      title: common.title || file.name,
      artist: common.artist || 'Unknown Artist',
      album: common.album || 'Unknown Album',
      duration: format.duration || 0,
      picture: pictureUrl,
      file,
      url: URL.createObjectURL(file), // Used for the <audio> source
      id: crypto.randomUUID()
    };
  } catch (error) {
    console.error('Error parsing metadata for', file.name, error);
    return {
      title: file.name,
      artist: 'Unknown Artist',
      album: 'Unknown Album',
      duration: 0,
      picture: null,
      file,
      url: URL.createObjectURL(file),
      id: crypto.randomUUID()
    };
  }
}
