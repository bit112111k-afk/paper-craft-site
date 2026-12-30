import { Hero } from '../components/sections/Hero';
import { About } from '../components/sections/About';
import { Artist } from '../components/sections/Artist';
import { Videos } from '../components/sections/Videos';
import { Craft } from '../components/sections/Craft';
import { Games } from '../components/sections/Games';
import { Sources } from '../components/sections/Sources';

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Artist />
      <Videos />
      <Craft />
      <Games />
      <Sources />
    </>
  );
}
