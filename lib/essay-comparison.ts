type Run = {text:string; changed:boolean}

export function compareEssayText(before:string,after:string) {
  const previous: Run[] = []
  const current: Run[] = []
  function push(runs: Run[], text: string, changed: boolean) {
    if (!text) return
    const last = runs.at(-1)
    if (last?.changed === changed) last.text += text
    else runs.push({text,changed})
  }

  const tokens = (text:string) => text.match(/[\p{L}\p{M}\p{N}]+|\s+|[^\p{L}\p{M}\p{N}\s]/gu) ?? []
  const a = tokens(before), b = tokens(after)
  let start = 0
  while (start<a.length && start<b.length && a[start]===b[start]) start++
  let left = a.length, right = b.length
  while(left>start && right>start && a[left-1]===b[right-1]) {left--;right--}
  const prefix = a.slice(0,start).join('')
  push(previous,prefix,false)
  push(current,prefix,false)
  const width = right-start+1, rows = left-start+1
  if (width*rows > 1_500_000) {
    push(previous,a.slice(start,left).join(''),true)
    push(current,b.slice(start,right).join(''),true)
  } else {
    const longest = new Uint16Array(width*rows)
    for(let i=rows-2;i>=0;i--) for(let j=width-2;j>=0;j--) {
      const linked = a[start+i]===b[start+j]
      longest[i*width+j] = linked ? 1+longest[(i+1)*width+j+1]
        : Math.max(longest[(i+1)*width+j],longest[i*width+j+1])
    }
    let i=0,j=0
    while(i<rows-1 || j<width-1) {
      if (i<rows-1 && j<width-1 && a[start+i]===b[start+j]) {
        const word=a[start+i]
        push(previous,word,false)
        push(current,word,false)
        i++;j++
      } else if (i<rows-1 && (j===width-1 || longest[(i+1)*width+j]>=longest[i*width+j+1])) {
        push(previous,a[start+i],true)
        i++
      } else {
        push(current,b[start+j],true)
        j++
      }
    }
  }
  const suffix=a.slice(left).join('')
  push(previous,suffix,false)
  push(current,suffix,false)
  return {previous,current}
}
