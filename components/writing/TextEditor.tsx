"use client";

import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import { TextStyle } from "@tiptap/extension-text-style";
import Color from "@tiptap/extension-color";
import Placeholder from "@tiptap/extension-placeholder";
import Link from "@tiptap/extension-link";
import TextAlign from "@tiptap/extension-text-align";
import { Button } from "@/components/ui/Button";
import { ColorPicker } from "@/components/ui/ColorPicker";
import { FontPicker } from "@/components/ui/FontPicker";
import { Slider } from "@/components/ui/Slider";
import { applySmartPunctuation } from "@/lib/writing/grammar";
import { AutoComplete } from "@/components/writing/AutoComplete";

interface TextEditorProps {
  value: string;
  onChange: (html: string, plainText: string) => void;
}

export function TextEditor({ value, onChange }: TextEditorProps) {
  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit,
      Underline,
      TextStyle,
      Color,
      Link,
      TextAlign.configure({
        types: ["heading", "paragraph"],
      }),
      Placeholder.configure({ placeholder: "Start writing your page..." }),
    ],
    content: value,
    editorProps: {
      attributes: {
        class:
          "prose prose-sm max-w-none min-h-[520px] px-12 py-14 text-[14px] leading-7 text-ms-text font-book focus:outline-none",
      },
    },
    onUpdate: ({ editor: activeEditor }) => {
      const html = activeEditor.getHTML();
      const plain = activeEditor.getText();
      onChange(html, plain);
    },
  });

  const plainText = editor?.getText() ?? "";

  if (!editor) return null;

  const setFontFamily = (font: string) => editor.chain().focus().setMark("textStyle", { fontFamily: font }).run();
  const setColor = (color: string) => editor.chain().focus().setColor(color).run();
  const setFontSize = (size: number) =>
    editor.chain().focus().setMark("textStyle", { fontSize: `${size}pt` }).run();

  return (
    <div className="border border-ms-border bg-white">
      <div className="flex flex-wrap items-center gap-2 border-b border-ms-border bg-ms-surface p-2">
        <Button variant="secondary" onClick={() => editor.chain().focus().toggleBold().run()}>
          B
        </Button>
        <Button variant="secondary" onClick={() => editor.chain().focus().toggleItalic().run()}>
          I
        </Button>
        <Button variant="secondary" onClick={() => editor.chain().focus().toggleUnderline().run()}>
          U
        </Button>
        <Button variant="secondary" onClick={() => editor.chain().focus().setTextAlign("left").run()}>
          Left
        </Button>
        <Button variant="secondary" onClick={() => editor.chain().focus().setTextAlign("center").run()}>
          Center
        </Button>
        <Button variant="secondary" onClick={() => editor.chain().focus().setTextAlign("right").run()}>
          Right
        </Button>
        <Button variant="secondary" onClick={() => editor.chain().focus().setTextAlign("justify").run()}>
          Justify
        </Button>
        <Button variant="secondary" onClick={() => editor.chain().focus().toggleBulletList().run()}>
          Bullets
        </Button>
        <Button variant="secondary" onClick={() => editor.chain().focus().toggleOrderedList().run()}>
          Numbering
        </Button>
        <Button variant="secondary" onClick={() => editor.chain().focus().sinkListItem("listItem").run()}>
          Indent
        </Button>
        <Button variant="secondary" onClick={() => editor.chain().focus().liftListItem("listItem").run()}>
          Outdent
        </Button>
        <FontPicker value="Georgia" onChange={setFontFamily} />
        <div className="w-32">
          <Slider min={8} max={144} value={12} onChange={setFontSize} />
        </div>
        <ColorPicker value="#000000" onChange={setColor} />
        <Button
          variant="secondary"
          onClick={() => {
            const normalized = applySmartPunctuation(editor.getHTML());
            editor.commands.setContent(normalized);
          }}
        >
          Smart Punctuation
        </Button>
      </div>

      <div className="relative">
        <EditorContent editor={editor} />
        <div className="absolute bottom-4 right-6">
          <AutoComplete
            context={plainText}
            onAccept={(completion) => {
              editor.chain().focus().insertContent(completion).run();
            }}
          />
        </div>
      </div>
    </div>
  );
}
