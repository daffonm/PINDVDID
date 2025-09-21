
import { Button } from '@/components/ui/button';
import { Bell } from 'lucide-react';

export default function WhatsAppBlastPage() {
  return (
    <div>
        <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold">WhatsApp Blast</h1>
            <Button variant="ghost" size="icon">
                <Bell className="h-6 w-6" />
            </Button>
        </div>
      <p>Content for WhatsApp Blast page.</p>
    </div>
  );
}
