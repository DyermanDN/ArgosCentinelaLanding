import { LandingInteractions } from './landing-interactions';
import { landingMarkup } from './landing-content';

export default function Home() {
  return (
    <main>
      <div dangerouslySetInnerHTML={{ __html: landingMarkup }} />
      <LandingInteractions />
    </main>
  );
}
