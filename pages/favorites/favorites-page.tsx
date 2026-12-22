import { useState } from 'react';

import { FavoritesCategories } from './components/favorites-categories';
import { FavoriteStructures } from './components/favorite-structures';

import { PageHeader } from '../../components/common/pageheader';
import { favoriteStructures } from './data/favorites.data';
import { FavoriteExperts } from './components/favorite-experts';
import { favoriteExperts } from './data/favorite-experts.data';
import { FavoriteProducts } from './components/favorite-products';
import { favoriteProducts } from './data/favorite-products.data';
import { FavoriteOpportunities } from './components/favorite-opportunities';
import { favoriteOpportunities } from './data/favorite-opportunities.data';
import { FavoriteEvents } from './components/favorite-events';
import { favoriteEvents } from './data/favorite-events.data';

export function FavoritesPage() {
  const [activeCategory, setActiveCategory] = useState('structures');

  const handleWrite = (structure: (typeof favoriteStructures)[number]) => {
    console.log('Écrire à :', structure.name);
  };

  const handleRemove = (structure: (typeof favoriteStructures)[number]) => {
    console.log('Retirer des favoris :', structure.name);
  };

  return (
    <div className="w-full min-w-0 space-y-6">
      <PageHeader
        title="Mes favoris"
        description="Tout ce que vous avez mis de côté, rangé par type."
      />

      <FavoritesCategories
        value={activeCategory}
        onChange={setActiveCategory}
      />

      <div className="min-w-0">
        {activeCategory === 'structures' && (
          <FavoriteStructures
            structures={favoriteStructures}
            onWrite={handleWrite}
            onRemove={handleRemove}
          />
        )}

        {activeCategory === 'experts' && (
  <FavoriteExperts
    experts={favoriteExperts}
    onWrite={(expert) => {
      console.log('Écrire à :', expert.name);
    }}
    onRemove={(expert) => {
      console.log('Retirer des favoris :', expert.name);
    }}
  />
)}

        {activeCategory === 'products' && (
  <FavoriteProducts
    products={favoriteProducts}
    onRemove={(product) => {
      console.log('Retirer des favoris :', product.name);
    }}
  />
)}

        {activeCategory === 'opportunities' && (
  <FavoriteOpportunities
    opportunities={favoriteOpportunities}
    onRemove={(opportunity) => {
      console.log('Retirer des favoris :', opportunity.title);
    }}
  />
)}

        {activeCategory === 'events' && (
  <FavoriteEvents
    events={favoriteEvents}
    onRemove={(event) => {
      console.log('Retirer des favoris :', event.title);
    }}
  />
)}
      </div>
    </div>
  );
}