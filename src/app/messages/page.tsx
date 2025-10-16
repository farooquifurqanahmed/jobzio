import Image from 'next/image';
import { conversations, messages, currentUser } from '@/lib/placeholder-data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import { Search, Send } from 'lucide-react';

export default function MessagesPage() {
    const meAvatar = PlaceHolderImages.find(p => p.id === currentUser.avatarId);
    
    return (
        <div className="h-[calc(100vh-4rem)] flex">
            <div className="w-1/3 border-r flex flex-col">
                <div className="p-4 border-b">
                    <h1 className="text-2xl font-bold">Messages</h1>
                    <div className="relative mt-4">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input placeholder="Search messages" className="pl-8" />
                    </div>
                </div>
                <ScrollArea className="flex-grow">
                    {conversations.map((convo, index) => {
                        const participantAvatar = PlaceHolderImages.find(p => p.id === convo.participant.avatarId);
                        return (
                            <div key={convo.id}>
                                <div className={cn(
                                    "p-4 flex items-center gap-4 cursor-pointer hover:bg-secondary",
                                    index === 0 && "bg-secondary"
                                )}>
                                    <Avatar>
                                        {participantAvatar && <AvatarImage src={participantAvatar.imageUrl} alt={convo.participant.name} />}
                                        <AvatarFallback>{convo.participant.name.charAt(0)}</AvatarFallback>
                                    </Avatar>
                                    <div className="flex-grow overflow-hidden">
                                        <div className="flex justify-between items-center">
                                            <h3 className="font-semibold truncate">{convo.participant.name}</h3>
                                            <p className="text-xs text-muted-foreground">{convo.timestamp}</p>
                                        </div>
                                        <p className="text-sm text-muted-foreground truncate">{convo.lastMessage}</p>
                                    </div>
                                    {convo.unread && <div className="w-2 h-2 rounded-full bg-primary"></div>}
                                </div>
                                <Separator />
                            </div>
                        )
                    })}
                </ScrollArea>
            </div>
            <div className="w-2/3 flex flex-col bg-secondary">
                <div className="p-4 border-b bg-background flex items-center gap-4">
                     <Avatar>
                         <AvatarImage src={PlaceHolderImages.find(p => p.id === conversations[0].participant.avatarId)?.imageUrl} alt={conversations[0].participant.name} />
                         <AvatarFallback>{conversations[0].participant.name.charAt(0)}</AvatarFallback>
                     </Avatar>
                     <div>
                        <h2 className="text-xl font-bold">{conversations[0].participant.name}</h2>
                        <p className="text-sm text-muted-foreground">Online</p>
                     </div>
                </div>
                <ScrollArea className="flex-grow p-4 md:p-6">
                    <div className="space-y-6">
                        {messages.map((message) => {
                            const isMe = message.sender === 'me';
                            const msgAvatar = isMe ? meAvatar : PlaceHolderImages.find(p => p.id === message.avatarId);
                            
                            return (
                            <div key={message.id} className={cn("flex items-end gap-3", isMe && "flex-row-reverse")}>
                                <Avatar>
                                    {msgAvatar && <AvatarImage src={msgAvatar.imageUrl} alt="Avatar" />}
                                    <AvatarFallback>{isMe ? currentUser.name.charAt(0) : 'U'}</AvatarFallback>
                                </Avatar>
                                <div className={cn(
                                    "max-w-xs md:max-w-md p-3 rounded-lg",
                                    isMe ? "bg-primary text-primary-foreground" : "bg-background"
                                )}>
                                    <p className="text-sm">{message.text}</p>
                                    <p className={cn("text-xs mt-1", isMe ? "text-primary-foreground/70" : "text-muted-foreground")}>{message.timestamp}</p>
                                </div>
                            </div>
                        )})}
                    </div>
                </ScrollArea>
                <div className="p-4 border-t bg-background">
                    <div className="relative">
                        <Input placeholder="Type your message..." className="pr-12" />
                        <Button size="icon" variant="ghost" className="absolute top-1/2 right-1 -translate-y-1/2">
                            <Send className="h-5 w-5 text-primary"/>
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}
