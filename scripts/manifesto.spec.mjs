import { describe, expect, it } from 'vitest'
import { importsEstaticos } from './manifesto.mjs'

const m = {
  'index.html': { file: 'assets/index.js', imports: ['_vendor.js'], dynamicImports: ['src/lib/consentDocx.ts'] },
  '_vendor.js': { file: 'assets/vendor.js' },
  'src/lib/consentDocx.ts': { file: 'assets/consentDocx.js', imports: ['_docx.js'] },
  '_docx.js': { file: 'assets/docx.js' },
}

describe('importsEstaticos', () => {
  it('segue só os imports estáticos a partir da entrada', () => {
    expect(importsEstaticos(m).sort()).toEqual(['_vendor.js', 'index.html'])
  })

  it('não entra em ciclo', () => {
    const ciclo = { a: { file: 'a.js', imports: ['b'] }, b: { file: 'b.js', imports: ['a'] } }
    expect(importsEstaticos(ciclo, 'a').sort()).toEqual(['a', 'b'])
  })
})
