const ChatPage = async ({ params }) => {
  const { chatID } = await params;

  return (
    <>
      CHAT ID { chatID }
    </>
  )

}
export default ChatPage