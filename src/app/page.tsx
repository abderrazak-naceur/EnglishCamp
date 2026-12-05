import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { EntryHeader } from '@/components/session/EntryHeader';
import { Button } from '@/components/ui/shadcn/button';
import { WelcomeWorld } from '@/components/brand/WelcomeWorld';
import './welcome.css';

export default function WelcomePage() {
  return (
    <div className="camp-entry-auth camp-public-welcome">
      <EntryHeader />
      <section className="camp-welcome-layout" aria-labelledby="welcome-heading">
        <div className="camp-welcome-illustration">
          <WelcomeWorld />
        </div>
        <div className="camp-welcome-copy">
          <h1 id="welcome-heading">Find your voice <span>in English.</span></h1>
          <p className="camp-welcome-description">Practise real conversations and build your English, one short lesson at a time.</p>
          <div className="camp-welcome-ctas">
            <Button asChild>
              <Link className="camp-welcome-primary" href="/learning-home">
                Start learning
                <ArrowRight aria-hidden="true" size={18} />
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link className="camp-welcome-secondary" href="/levels/band4-5">Browse courses</Link>
            </Button>
          </div>
          <p className="camp-welcome-hint">Free to use. No invitation needed.</p>
        </div>
      </section>
    </div>
  );
}
