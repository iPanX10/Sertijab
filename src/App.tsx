import { useMemo, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { kenanganData, type PhotoItem } from './data/kenangan';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { TimelineSection } from './components/TimelineSection';
import { GallerySection } from './components/GallerySection';
import { ScrapbookSection, albumPhotos } from './components/ScrapbookSection';
import { LessonsSection } from './components/LessonsSection';
import { ClosingLetterSection } from './components/ClosingLetterSection';
import { LightboxModal } from './components/LightboxModal';
import { MusicPlayer } from './components/MusicPlayer';

export function App() {
  const [selectedPhoto, setSelectedPhoto] = useState<PhotoItem | null>(null);

  // Kumpulan seluruh foto halaman agar navigasi Prev/Next di Lightbox terasa menyatu
  const allPhotos = useMemo<PhotoItem[]>(() => {
    const timelinePhotos: PhotoItem[] = kenanganData.timeline.moments.map(
      (moment) => ({
        id: moment.id,
        src: moment.photo,
        alt: moment.photoAlt,
        caption: moment.photoCaption || moment.title,
        date: moment.date,
        aspect: 'landscape',
      }),
    );

    return [
      kenanganData.hero.photo,
      ...timelinePhotos,
      ...kenanganData.gallery.photos,
      ...albumPhotos,
    ];
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="paper-grain min-h-screen bg-[#FAF8EF] text-[#223127]">
        <Navbar
          brandLabel={kenanganData.siteMeta.brandLabel}
          labName={kenanganData.siteMeta.labName}
        />

        <main>
          <HeroSection
            hero={kenanganData.hero}
            onOpenPhoto={setSelectedPhoto}
          />

          <TimelineSection
            timeline={kenanganData.timeline}
            onOpenPhoto={setSelectedPhoto}
          />

          <GallerySection
            gallery={kenanganData.gallery}
            isLightboxOpen={selectedPhoto !== null}
            onOpenPhoto={setSelectedPhoto}
          />

          <ScrapbookSection
            photos={albumPhotos}
            onOpenPhoto={setSelectedPhoto}
          />

          <LessonsSection lessons={kenanganData.lessons} />

          <ClosingLetterSection
            letter={kenanganData.letter}
            footerNote={kenanganData.siteMeta.footerNote}
          />
        </main>

        <MusicPlayer music={kenanganData.music} />

        <LightboxModal
          photo={selectedPhoto}
          photos={allPhotos}
          onClose={() => setSelectedPhoto(null)}
          onSelectPhoto={setSelectedPhoto}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
