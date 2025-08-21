"use client"

import type React from "react"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Copy, Check } from "lucide-react"
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter"
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism"

interface ComponentDemoProps {
  component: {
    id: string
    name: string
    description: string
    tags: string[]
    component: React.ComponentType
    code: string
  }
}

export function ComponentDemo({ component }: ComponentDemoProps) {
  const [copied, setCopied] = useState(false)

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(component.code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <Tabs defaultValue="preview" className="w-full">
      <div className="flex items-center justify-between px-6 py-4 border-b">
        <TabsList>
          <TabsTrigger value="preview">Preview</TabsTrigger>
          <TabsTrigger value="code">Code</TabsTrigger>
        </TabsList>
        <Button variant="outline" size="sm" onClick={copyToClipboard} className="ml-auto bg-transparent">
          {copied ? <Check className="w-4 h-4 mr-2" /> : <Copy className="w-4 h-4 mr-2" />}
          {copied ? "Copied!" : "Copy Code"}
        </Button>
      </div>

      <TabsContent value="preview" className="p-0 m-0">
        <div className="bg-muted/30 p-8 min-h-[200px] flex items-center justify-center">
          <div className="w-full max-w-4xl">
            <component.component />
          </div>
        </div>
      </TabsContent>

      <TabsContent value="code" className="p-0 m-0">
        <div className="relative">
          <SyntaxHighlighter
            language="tsx"
            style={oneDark}
            customStyle={{
              margin: 0,
              borderRadius: 0,
              fontSize: "14px",
              lineHeight: "1.5",
            }}
          >
            {component.code}
          </SyntaxHighlighter>
        </div>
      </TabsContent>
    </Tabs>
  )
}
