import CollectionCard from '../CollectionCard';
import mensBanner from '@assets/generated_images/Men\'s_collection_banner_4ceb915a.png';

export default function CollectionCardExample() {
  return (
    <div className="p-8 max-w-md">
      <CollectionCard
        title="Men's Collection"
        description="Sophisticated styles for the modern gentleman"
        itemCount={245}
        image={mensBanner}
        onExplore={() => console.log('Explore clicked')}
      />
    </div>
  );
}
