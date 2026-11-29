function albumTransaction(mode, operation) {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open("christmas-wish-tree-album", 1);
    request.onupgradeneeded = () => request.result.createObjectStore("albums");
    request.onerror = () => reject(request.error);
    request.onsuccess = () => {
      const db = request.result;
      const tx = db.transaction("albums", mode);
      const query = operation(tx.objectStore("albums"));
      tx.oncomplete = () => { db.close(); resolve(query.result); };
      tx.onabort = () => { db.close(); reject(tx.error); };
    };
  });
}

export function readAlbum() {
  return albumTransaction("readonly", store => store.get("saved"));
}

export function writeAlbum(photos) {
  const snapshot = photos.map(({src, caption}) => ({src, caption}));
  return albumTransaction("readwrite", store => store.put(snapshot, "saved"));
}
