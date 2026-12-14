import { afterEach, expect, test, vi } from 'vitest'
import { downloadBlob } from './download'

afterEach(() => {
  vi.useRealTimers()
})

test('baixa o arquivo e só revoga o endereço temporário depois (alguns navegadores leem o blob após o clique)', () => {
  vi.useFakeTimers()
  const createObjectURL = vi.fn(() => 'blob:mais-vida/1')
  const revokeObjectURL = vi.fn()
  vi.stubGlobal('URL', Object.assign(Object.create(URL), { createObjectURL, revokeObjectURL }))
  const click = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {})

  downloadBlob(new Blob(['x']), 'termo.docx')
  expect(click).toHaveBeenCalledTimes(1)
  expect(document.querySelector('a[download]')).toBeNull() // o link temporário não fica na página
  expect(revokeObjectURL).not.toHaveBeenCalled()

  vi.advanceTimersByTime(1000)
  expect(revokeObjectURL).toHaveBeenCalledWith('blob:mais-vida/1')
  click.mockRestore()
})
