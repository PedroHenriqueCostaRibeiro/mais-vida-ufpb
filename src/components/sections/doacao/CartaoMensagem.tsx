/** Prévia da mensagem em balão de conversa. */
export function CartaoMensagem({ mensagem }: { mensagem: string }) {
  return (
    <div className="rounded-[16px] bg-[#DCF8C6] p-6 text-ink shadow-inner sm:p-7">
      <p
        data-testid="message-preview"
        className="text-[1.02rem] leading-relaxed [overflow-wrap:anywhere]"
        style={{ whiteSpace: 'pre-line' }}
      >
        {mensagem}
      </p>
    </div>
  )
}
