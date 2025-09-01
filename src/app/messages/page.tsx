import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Paperclip, Search, Send } from "lucide-react";
import { Card } from "@/components/ui/card";

const conversations = [
    { id: '1', name: 'Alice Johnson', message: 'Sounds great! I\'m available to chat tomorrow.', time: '2:45 PM', avatar: '1' },
    { id: '2', name: 'Bob Williams', message: 'Can you tell me more about the company culture?', time: '1:30 PM', avatar: '2', unread: 2 },
    { id: '3', name: 'Charlie Brown', message: 'Thank you for the opportunity!', time: 'Yesterday', avatar: '3' },
    { id: '4', name: 'Diana Prince', message: 'I\'ve attached my portfolio for your review.', time: '3d ago', avatar: '4' },
    { id: '5', name: 'Ethan Hunt', message: 'Looking forward to our call.', time: '4d ago', avatar: '5' },
];

const selectedConversation = {
    name: 'Bob Williams',
    avatar: '2',
    messages: [
        { from: 'them', text: 'Hi, thanks for reaching out. I\'m interested in the UX/UI Designer role.' },
        { from: 'me', text: 'Hello Bob, we were impressed with your profile. Are you open to a quick chat this week?' },
        { from: 'them', text: 'Absolutely. What time works for you?' },
        { from: 'me', text: 'How about Thursday at 3 PM EST?' },
        { from: 'them', text: 'Can you tell me more about the company culture?' },
    ]
};

export default function MessagesPage() {
  return (
    <div className="flex flex-col h-full">
      <div className="flex-shrink-0">
        <h1 className="font-headline text-3xl font-bold tracking-tight">Messages</h1>
        <p className="text-muted-foreground">Communicate directly with candidates.</p>
      </div>
      <Card className="mt-6 flex-grow flex flex-col">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 h-full flex-grow">
          <div className="md:col-span-1 lg:col-span-1 border-r flex flex-col h-full">
            <div className="p-4 border-b flex-shrink-0">
              <div className="relative">
                <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search conversations" className="pl-8" />
              </div>
            </div>
            <ScrollArea className="flex-1">
              {conversations.map((conv) => (
                <div key={conv.id} className={`p-4 flex items-start gap-4 cursor-pointer hover:bg-muted/50 ${conv.id === '2' ? 'bg-muted' : ''}`}>
                  <Avatar>
                    <AvatarImage src={`https://picsum.photos/40/40?random=${conv.avatar}`} data-ai-hint="person avatar"/>
                    <AvatarFallback>{conv.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 overflow-hidden">
                    <div className="flex justify-between">
                      <p className="font-semibold">{conv.name}</p>
                      <p className="text-xs text-muted-foreground shrink-0">{conv.time}</p>
                    </div>
                    <div className="flex justify-between items-center">
                      <p className="text-sm text-muted-foreground truncate">{conv.message}</p>
                      {conv.unread && (
                        <div className="bg-primary text-primary-foreground text-xs rounded-full h-5 w-5 flex items-center justify-center shrink-0 ml-2">{conv.unread}</div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </ScrollArea>
          </div>
          <div className="hidden md:col-span-2 lg:col-span-3 md:flex flex-col h-full">
            <div className="p-4 border-b flex items-center gap-4 flex-shrink-0">
              <Avatar>
                <AvatarImage src={`https://picsum.photos/40/40?random=${selectedConversation.avatar}`} data-ai-hint="person avatar"/>
                <AvatarFallback>{selectedConversation.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <p className="font-semibold text-lg">{selectedConversation.name}</p>
            </div>
            <ScrollArea className="flex-1 p-6 space-y-4 bg-muted/20">
              {selectedConversation.messages.map((msg, index) => (
                <div key={index} className={`flex items-end gap-2 ${msg.from === 'me' ? 'justify-end' : 'justify-start'}`}>
                  {msg.from === 'them' && <Avatar className="h-8 w-8"><AvatarImage src={`https://picsum.photos/32/32?random=${selectedConversation.avatar}`} data-ai-hint="person avatar" /></Avatar>}
                  <div className={`max-w-xs lg:max-w-md p-3 rounded-lg ${msg.from === 'me' ? 'bg-primary text-primary-foreground' : 'bg-card border'}`}>
                    {msg.text}
                  </div>
                </div>
              ))}
            </ScrollArea>
            <div className="p-4 border-t bg-card flex-shrink-0">
              <div className="relative">
                <Input placeholder="Type a message..." className="pr-24" />
                <div className="absolute right-1 top-1/2 -translate-y-1/2 flex items-center">
                  <Button variant="ghost" size="icon"><Paperclip className="h-5 w-5 text-muted-foreground" /></Button>
                  <Button size="sm"><Send className="h-4 w-4" /></Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
