const combinedId = /^[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}\.[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}$/i

export function noteInvite(value: unknown) {
  return value === 'caderno' || typeof value === 'string' && combinedId.test(value) ? value : undefined
}

export function noteInviteDestination(value: unknown) {
  const invite = noteInvite(value)
  return invite ? '/portal?secao=notas&compartilhadas=1' + (invite === 'caderno' ? '' : '&pagina=' + encodeURIComponent(invite)) : '/portal'
}
