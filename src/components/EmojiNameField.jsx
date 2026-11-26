import { useState } from 'react'
import EmojiPicker, { EmojiStyle } from 'emoji-picker-react'
import { SmileyIcon } from '@phosphor-icons/react'

export default function EmojiNameField({
  label = 'What should we call you?',
  value,
  onChange,
  theme = 'auto',
}) {
  const [open, setOpen] = useState(false)

  return (
    <div>
      <label htmlFor="display-name" className="block text-sm">
        {label}
      </label>

      <div className="mt-2 flex items-center gap-3 rounded-xl bg-white/80 px-4 ring-1 ring-black/10">
        <input
          id="display-name"
          type="text"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="block w-full bg-transparent py-2.5 text-base"
        />
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label="Add an emoji"
          aria-expanded={open}
          className="text-muted hover:text-ink"
        >
          <SmileyIcon size={22} weight={open ? 'fill' : 'regular'} aria-hidden="true" />
        </button>
      </div>

      {open && (
        <div className="mt-3">
          <EmojiPicker
            theme={theme}
            emojiStyle={EmojiStyle.GOOGLE}
            width={300}
            height={360}
            previewConfig={{ showPreview: false }}
            onEmojiClick={(emojiData) => onChange(value + emojiData.emoji)}
          />
        </div>
      )}
    </div>
  )
}