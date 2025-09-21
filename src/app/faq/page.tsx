
import {
  Search,
  Book,
  FileText,
  BadgePercent,
  Flame,
  Wallet,
  Settings,
  Youtube,
  KeyRound,
  User,
  ShoppingBag,
  Ticket,
  Users,
  Globe,
  Bell,
  MessageSquare,
  Sparkles,
  Link,
  Mail,
  Database,
  Lightbulb,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
} from '@/components/ui/card';

const topFaqs = [
  {
    icon: <FileText className="h-6 w-6 text-blue-500" />,
    text: 'Tutorial menjual produk digital di lynk.id',
  },
  {
    icon: <FileText className="h-6 w-6 text-purple-500" />,
    text: 'Tutorial Menambahkan Watermark otomatis pada PDF',
    new: true,
  },
  {
    icon: <Flame className="h-6 w-6 text-red-500" />,
    text: 'Tutorial Meta Pixel dan CAPI dengan Lynk.id atau custom domain',
    hot: true,
  },
  {
    icon: <BadgePercent className="h-6 w-6 text-green-500" />,
    text: 'Tutorial Menjadi Afiliator di lynk.id Sebagai Penjual',
  },
  {
    icon: <Wallet className="h-6 w-6 text-yellow-500" />,
    text: 'Tutorial Penarikan Dana di Lynk.id',
  },
];

const faqCategories = [
  {
    title: 'General',
    items: [
      { icon: <KeyRound className="h-5 w-5" />, text: 'Tutorial Ganti/Lupa Pasword Lynk.id' },
      { icon: <Youtube className="h-5 w-5" />, text: 'Tutorial Embed Youtube di Lynk.id' },
      { icon: <FileText className="h-5 w-5" />, text: 'Bagaimana Memberhentikan Langganan Lynk.id Pro', tag: 'API' },
      { icon: <ShoppingBag className="h-5 w-5" />, text: 'Bagaimana Cara Menjual Produk Di lynk.id' },
      { icon: <User className="h-5 w-5" />, text: 'Tips Memilih Username Lynk.id Yang Baik' },
    ],
  },
  {
    title: 'Integration',
    items: [
      { icon: <Flame className="h-5 w-5 text-red-500" />, text: 'Tutorial Meta Pixel dan CAPI dengan Lynk.id atau custom domain', hot: true },
      { icon: <Bell className="h-5 w-5" />, text: 'Data pembelian tidak muncul di laporan Ads Meta' },
      { icon: <Settings className="h-5 w-5" />, text: 'Panduan Instalasi Google Tag Manager (GTM) dan Google Analytics 4 (GA4)', new: true },
      { icon: <Ticket className="h-5 w-5" />, text: 'Tutorial instalasi TikTok Pixel di Lynk.id melalui Google Tag Manager', new: true },
    ],
  },
  {
    title: 'Payment',
    items: [
        { icon: <Wallet className="h-5 w-5" />, text: 'Cara Input No Rekening dan ganti no rekening di lynk.id' },
        { icon: <KeyRound className="h-5 w-5" />, text: 'Tutorial Aktivasi Paypal lynk.id' },
        { icon: <ShoppingBag className="h-5 w-5" />, text: 'Tutorial Upgrade PRO account lynk.id' },
        { icon: <Wallet className="h-5 w-5" />, text: 'Tutorial Penarikan Dana di Lynk.id' },
        { icon: <FileText className="h-5 w-5" />, text: "Tutorial mengatur penanggung 'convenience fee' dan durasi pembayaran" },
    ],
  },
  {
    title: 'Product',
    items: [
      { icon: <MessageSquare className="h-5 w-5" />, text: 'Custom Message untuk customer setelah pembelian' },
      { icon: <Ticket className="h-5 w-5" />, text: 'Tutorial Membuat Event Online di lynk.id' },
      { icon: <FileText className="h-5 w-5" />, text: 'Tutorial Hapus produk Affiliate' },
      { icon: <Users className="h-5 w-5" />, text: 'Tutorial Multi Admin di Lynk.id' },
      { icon: <Globe className="h-5 w-5" />, text: 'Tutorial custom domain di lynk.id' },
    ],
  },
  {
    title: 'Promotion',
    items: [
      { icon: <Sparkles className="h-5 w-5" />, text: 'Tutorial Menjadi Afiliator di lynk.id Sebagai Penjual' },
      { icon: <MessageSquare className="h-5 w-5" />, text: 'Tutorial WhatsApp broadcast menggunakan Lynk.id' },
      { icon: <Mail className="h-5 w-5" />, text: 'Tutorial Mengirimkan E-Mail Broadcast' },
    ],
  },
  {
    title: 'Tips & Trick',
    items: [
        { icon: <Database className="h-5 w-5" />, text: 'Tutorial Mengumpulkan Database Email / Telepon' },
        { icon: <Lightbulb className="h-5 w-5" />, text: 'Cara Mencari Produk Affiliate di Lynk.id' },
        { icon: <Mail className="h-5 w-5" />, text: 'Email receipt - akses produk tidak diterima Customer' },
        { icon: <Link className="h-5 w-5" />, text: 'Link Lynk.id di blok atau dihapus oleh Facebook' },
        { icon: <FileText className="h-5 w-5" />, text: 'Tutorial Verifikasi Custom Domain di Meta' },
    ],
  },
];

export default function FaqPage() {
  return (
    <div className="bg-muted/20 min-h-screen">
      <div className="bg-green-50/50 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <Card className="bg-white/80 backdrop-blur-sm shadow-xl rounded-2xl p-8 border-green-200">
            <div className="text-center">
              <h1 className="text-4xl font-bold text-foreground">Lynk.id Knowledge Base</h1>
              <p className="mt-2 text-muted-foreground">
                Discover what Lynk.id can do to help you achieve your goals
              </p>
            </div>
            <div className="mt-8 max-w-lg mx-auto flex">
              <Input
                type="text"
                placeholder="e.g. custom domain"
                className="flex-grow rounded-l-lg text-base"
              />
              <Button className="rounded-r-lg">
                <Search className="h-5 w-5 mr-2" />
                Search
              </Button>
            </div>
          </Card>
        </div>
      </div>

      <div className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-center text-2xl font-bold text-foreground mb-8">
            TOP 5 FAQ
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {topFaqs.map((faq, index) => (
              <Card key={index} className="bg-white shadow-md hover:shadow-lg transition-shadow rounded-xl">
                <CardContent className="p-4 flex items-center space-x-4">
                  <div className="flex-shrink-0">{faq.icon}</div>
                  <div className="flex-grow">
                    <p className="font-semibold text-sm">{faq.text}</p>
                    <div className="mt-1">
                        {faq.new && <Badge variant="secondary">New!</Badge>}
                        {faq.hot && <Badge variant="destructive">HOT TOPIC</Badge>}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      <div className="pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {faqCategories.map((category) => (
              <div key={category.title}>
                <h3 className="text-xl font-bold mb-6 text-foreground">{category.title}</h3>
                <ul className="space-y-4">
                  {category.items.map((item, index) => (
                    <li key={index} className="flex items-start group">
                      <div className="flex-shrink-0 mt-1 mr-3 text-muted-foreground group-hover:text-primary transition-colors">
                        {item.icon}
                      </div>
                      <div className="flex-grow">
                         <a href="#" className="text-foreground hover:text-primary transition-colors group-hover:underline">
                            {item.tag && <span className="font-mono text-xs bg-muted text-muted-foreground rounded px-1.5 py-0.5 mr-2">{item.tag}</span>}
                            {item.text}
                            {item.new && <Badge variant="secondary" className="ml-2">New!</Badge>}
                            {item.hot && <Badge variant="destructive" className="ml-2">HOT TOPIC</Badge>}
                        </a>
                      </div>
                    </li>
                  ))}
                </ul>
                <a href="#" className="text-sm text-primary hover:underline mt-6 inline-block">Show more ↓</a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
