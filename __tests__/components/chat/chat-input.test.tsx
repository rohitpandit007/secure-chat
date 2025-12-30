import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ChatInput } from '@/components/chat/chat-input'

function setup(disabled = false) {
  const onSendMessage = vi.fn()
  render(<ChatInput onSendMessage={onSendMessage} disabled={disabled} />)
  const input = screen.getByPlaceholderText(/type a message/i) as HTMLInputElement
  const button = screen.getByRole('button')
  return { onSendMessage, input, button, user: userEvent.setup() }
}

describe('ChatInput', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('should call onSendMessage with trimmed message when Send button is clicked', async () => {
    const { input, button, onSendMessage, user } = setup()
    await user.type(input, '  hello world  ')
    await user.click(button)
    expect(onSendMessage).toHaveBeenCalledTimes(1)
    expect(onSendMessage).toHaveBeenCalledWith('hello world')
  })

  it('should not call onSendMessage when the input is empty or only whitespace', async () => {
    const { input, button, onSendMessage, user } = setup()
    await user.type(input, '   ')
    expect(button).toBeDisabled()
    await user.click(button)
    expect(onSendMessage).not.toHaveBeenCalled()
  })

  it('should disable the Send button when the input is empty or whitespace', async () => {
    const { input, button, user } = setup()
    expect(button).toBeDisabled()
    await user.type(input, '   ')
    expect(button).toBeDisabled()
    await user.clear(input)
    await user.type(input, 'a')
    expect(button).not.toBeDisabled()
  })

  it('should disable the input and button when disabled prop is true', () => {
    const { input, button } = setup(true)
    expect(input).toBeDisabled()
    expect(button).toBeDisabled()
  })

  it('should send the message on Enter key press (without Shift) and clear input', async () => {
    const { input, onSendMessage, user } = setup()
    await user.type(input, 'Hello{Enter}')
    expect(onSendMessage).toHaveBeenCalledTimes(1)
    expect(onSendMessage).toHaveBeenCalledWith('Hello')
    expect(input.value).toBe('')
  })

  it('should not send the message on Shift+Enter key press', async () => {
    const { input, onSendMessage, user } = setup()
    await user.type(input, 'Hello')
    await user.keyboard('{Shift>}{Enter}{/Shift}')
    expect(onSendMessage).not.toHaveBeenCalled()
    // Input should still contain original text
    expect(input.value).toBe('Hello')
  })

  it('should clear the input after a successful send via click', async () => {
    const { input, button, onSendMessage, user } = setup()
    await user.type(input, 'test message')
    await user.click(button)
    expect(onSendMessage).toHaveBeenCalledWith('test message')
    expect(input.value).toBe('')
  })

  it('should not send when disabled even if Enter is pressed', async () => {
    const { input, onSendMessage, user } = setup(true)
    await user.type(input, 'Blocked{Enter}')
    expect(onSendMessage).not.toHaveBeenCalled()
  })

  it('should trim the message before sending', async () => {
    const { input, button, onSendMessage, user } = setup()
    await user.type(input, '   spaced   ')
    await user.click(button)
    expect(onSendMessage).toHaveBeenCalledWith('spaced')
  })

  it('should keep current input value if send is prevented (empty/whitespace)', async () => {
    const { input, button, onSendMessage, user } = setup()
    await user.type(input, '   ')
    await user.click(button)
    expect(onSendMessage).not.toHaveBeenCalled()
    // Value remains as typed
    expect(input.value).toBe('   ')
  })

  it('should not send when disabled even if Send button is clicked', async () => {
    const { input, button, onSendMessage, user } = setup(true)
    await user.type(input, 'Cannot send')
    await user.click(button)
    expect(onSendMessage).not.toHaveBeenCalled()
  })

  it('should not send on Enter when message is whitespace-only and should call preventDefault', async () => {
    const { input, onSendMessage } = setup()
    const pd = vi.fn()
    await userEvent.type(input, '   ')
    fireEvent.keyPress(input, { key: 'Enter', charCode: 13, shiftKey: false, preventDefault: pd })
    expect(onSendMessage).not.toHaveBeenCalled()
    expect(pd).toHaveBeenCalled()
    expect((input as HTMLInputElement).value).toBe('   ')
  })

  it('should call preventDefault on Enter without Shift and send the message', async () => {
    const { input, onSendMessage } = setup()
    const pd = vi.fn()
    await userEvent.type(input, 'Hello World')
    fireEvent.keyPress(input, { key: 'Enter', charCode: 13, shiftKey: false, preventDefault: pd })
    expect(pd).toHaveBeenCalled()
    expect(onSendMessage).toHaveBeenCalledWith('Hello World')
    expect((input as HTMLInputElement).value).toBe('')
  })

  it('should not call preventDefault on Shift+Enter and should not send', async () => {
    const { input, onSendMessage } = setup()
    const pd = vi.fn()
    await userEvent.type(input, 'Hello')
    fireEvent.keyPress(input, { key: 'Enter', charCode: 13, shiftKey: true, preventDefault: pd })
    expect(pd).not.toHaveBeenCalled()
    expect(onSendMessage).not.toHaveBeenCalled()
    expect((input as HTMLInputElement).value).toBe('Hello')
  })

  it('should trim and send the message on Enter and then clear the input', async () => {
    const { input, onSendMessage, user } = setup()
    await user.type(input, '   spaced out   ')
    await user.keyboard('{Enter}')
    expect(onSendMessage).toHaveBeenCalledWith('spaced out')
    expect(input.value).toBe('')
  })
})
