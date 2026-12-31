let connection: Promise<IDBDatabase> | undefined

function database() {
  if (!connection) connection = new Promise<IDBDatabase>((resolve, reject) => {
    const request = indexedDB.open('trilha-arquivos-locais', 1)
    request.onupgradeneeded = () => request.result.createObjectStore('files')
    request.onerror = () => { connection = undefined; reject(request.error) }
    request.onsuccess = () => {
      const db = request.result
      db.onversionchange = () => { db.close(); connection = undefined }
      resolve(db)
    }
  })
  return connection
}

// List drafts without reading the handwriting or the PDFs into memory.
export async function deviceKeys(prefix: string) {
  const db = await database()
  return new Promise<string[]>((resolve, reject) => {
    const range = IDBKeyRange.bound(prefix, prefix + '\uffff')
    const request = db.transaction('files').objectStore('files').getAllKeys(range)
    request.onsuccess = () => resolve(request.result.map(String))
    request.onerror = () => reject(request.error)
  })
}

export async function readDevice<T>(key: string) {
  const db = await database()
  return new Promise<T | undefined>((resolve, reject) => {
    const request = db.transaction('files').objectStore('files').get(key)
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
}

export async function writeDevice(key: string, value?: unknown) {
  const db = await database()
  return new Promise<void>((resolve, reject) => {
    const transaction = db.transaction('files', 'readwrite')
    const store = transaction.objectStore('files')
    if (value === undefined) store.delete(key)
    else store.put(value, key)
    transaction.oncomplete = () => resolve()
    transaction.onabort = () => reject(transaction.error)
  })
}
