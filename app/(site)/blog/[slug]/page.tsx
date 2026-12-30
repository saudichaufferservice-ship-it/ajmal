import { blogPosts } from '@/data/blog';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Calendar, User, ChevronRight } from 'lucide-react';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import Link from 'next/link';
import { Metadata } from 'next';
import Schema from '@/components/Schema';
import FAQList from '@/components/FAQList';

/** "December 14, 2026" → "2026-12-14" without a time-zone shift. */
const isoDate = (d: string) => new Date(`${d} UTC`).toISOString().slice(0, 10);

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: post.title.length > 35 ? { absolute: post.title } : post.title,
    description: post.excerpt,
    alternates: {
      canonical: `/blog/${post.slug}/`,
    },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="bg-white min-h-screen pt-20 pb-32">
      <Schema 
        type="BlogPosting"
        data={{
          headline: post.title,
          description: post.excerpt,
          datePublished: isoDate(post.date),
          dateModified: isoDate(post.updated),
          image: `https://saudichauffeurservice.com${post.image}`,
          mainEntityOfPage: `https://saudichauffeurservice.com/blog/${post.slug}/`,
          author: { "@type": "Organization", "name": "Saudi Chauffeur Service", "url": "https://saudichauffeurservice.com/" },
          publisher: { "@id": "https://saudichauffeurservice.com" }
        }}
      />
      <Schema
        type="FAQPage"
        data={{ mainEntity: post.faqs.map(f => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })) }}
      />
      <Schema
        type="BreadcrumbList"
        data={{
          itemListElement: [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://saudichauffeurservice.com/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Blog",
              "item": "https://saudichauffeurservice.com/blog/"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": post.title,
              "item": `https://saudichauffeurservice.com/blog/${post.slug}/`
            }
          ]
        }}
      />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-6 animate-in slide-in-from-top-12 duration-1000">
           <Link href="/blog/" className="inline-flex items-center text-xs text-gray-500 uppercase font-bold tracking-widest hover:text-gold-accent transition-colors">
            <ChevronRight size={14} className="rotate-180 mr-2" /> Back to Blog
          </Link>
          <h1 className="text-3xl md:text-5xl font-black leading-tight text-slate-900">
            {post.title}
          </h1>
          <div className="flex items-center justify-center text-sm font-bold uppercase tracking-widest text-gray-500 space-x-8">
            <div className="flex items-center"><Calendar size={18} className="mr-2 text-gold-accent" /> Updated {post.updated}</div>
            <div className="flex items-center"><User size={18} className="mr-2 text-gold-accent" /> Saudi Chauffeur Service</div>
          </div>
        </div>

        <div className="aspect-[16/9] rounded-[2.5rem] overflow-hidden mb-16 shadow-2xl relative">
          <Image 
            src={post.image} 
            alt={post.imageAlt} 
            fill
            priority
            className="object-cover"
          />
        </div>

        <div className="prose prose-lg max-w-none text-gray-600 leading-relaxed space-y-8 font-paragraph">
          <p className="text-xl font-medium text-black">{post.excerpt}</p>
          {post.sections.map(s => (
            <section key={s.heading} className="space-y-4 pt-6">
              <h2 className="text-2xl md:text-3xl font-bold text-black">{s.heading}</h2>
              {s.paragraphs.map(p => <p key={p}>{p}</p>)}
              {s.bullets && (
                <ul className="list-disc ps-6 space-y-2 marker:text-gold-accent">
                  {s.bullets.map(x => <li key={x}>{x}</li>)}
                </ul>
              )}
            </section>
          ))}
        </div>

        <section className="mt-16">
          <h2 className="text-2xl md:text-3xl font-bold text-black mb-6">Common questions</h2>
          <FAQList faqs={post.faqs} />
        </section>

        <section className="mt-12 bg-slate-50 rounded-2xl p-8">
          <h2 className="text-xl font-bold text-black mb-4">Book this trip with a driver</h2>
          <ul className="space-y-2">
            {post.links.map(l => <li key={l.href}><Link href={l.href} className="text-primary font-bold underline underline-offset-4">{l.name}</Link></li>)}
          </ul>
        </section>

        {post.sources && (
          <section className="mt-10 text-sm text-gray-500 space-y-2">
            <p>Travel rules can change. Check these official websites before you leave:</p>
            <ul className="list-disc ps-6">
              {post.sources.map(x => <li key={x.url}><a href={x.url} target="_blank" rel="noopener" className="underline inline-block py-1">{x.name}</a></li>)}
            </ul>
          </section>
        )}

        <div className="mt-20 p-12 bg-black rounded-[2.5rem] text-white flex flex-col items-center text-center space-y-8 relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gold-accent/20 rounded-full translate-x-12 -translate-y-12" />
          <h3 className="text-[32px] font-normal relative">Ready to travel?</h3>
          <p className="text-gray-400 max-w-lg relative leading-relaxed">Send your date, pickup and number of passengers. You get your quote on WhatsApp in about 2 minutes.</p>
          <Link href="https://wa.me/966549100151" className="px-10 py-5 bg-gold-accent text-[#0c1320] font-bold rounded-xl hover:bg-white hover:text-black transition-all flex items-center shadow-lg active:scale-95 group relative" rel="nofollow">
            <WhatsAppIcon className="mr-3 group-hover:scale-110" />
            Book Your Ride via WhatsApp
          </Link>
        </div>
      </div>
    </article>
  );
}
