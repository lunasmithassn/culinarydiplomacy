import { useState } from 'react';
import { Search, X, ChefHat, Users, TrendingUp, Moon, Sun, Lock, Heart, Clock, Flame, Snowflake } from 'lucide-react';
import { recipes, embassies, triviaQuestions } from './data/recipes';
import type { Recipe } from './data/recipes';

function App() {
  const [page, setPage] = useState('home');
  const [dark, setDark] = useState(true);
  const [premium, setPremium] = useState(false);

  const render = () => {
    if (page === 'recipes') return <RecipesPage />;
    if (page === 'trivia') return <TriviaPage />;
    if (page === 'embassies') return <EmbassiesPage onClick={(_: string) => setPage('recipes')} />;
    if (page === 'membership') return <MembershipPage onJoin={() => setPremium(true)} />;
    return <HomePage onExplore={() => setPage('recipes')} onTrivia={() => setPage('trivia')} onMembership={() => setPage('membership')} onCountry={(_: string) => setPage('recipes')} />;
  };

  return (
    <div className={dark ? 'dark' : ''}>
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
        <nav className="sticky top-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-700">
          <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => setPage('home')}>
              <ChefHat className="h-8 w-8 text-orange-600" />
              <span className="text-xl font-bold">Embassy Eats</span>
            </div>
            <div className="hidden md:flex gap-6">
              {['Home', 'Recipes', 'Embassies', 'Trivia', 'Membership'].map(p => (
                <button key={p} onClick={() => setPage(p.toLowerCase())} className="hover:text-orange-600">{p}</button>
              ))}
            </div>
            <button onClick={() => setDark(!dark)}>{dark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}</button>
          </div>
        </nav>
        {render()}
        {premium && <PremiumModal onClose={() => setPremium(false)} />}
        <footer className="bg-slate-900 text-white py-12 text-center">© 2026 Embassy Eats</footer>
      </div>
    </div>
  );
}

function HomePage({ onTrivia, onMembership, onCountry }: { onExplore: () => void; onTrivia: () => void; onMembership: () => void; onCountry: (c: string) => void }) {
  return (
    <div>
      <section className="relative h-[600px] flex items-center justify-center">
        <div className="absolute inset-0 hero-gradient"><img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1920" className="w-full h-full object-cover opacity-30" /></div>
        <div className="relative z-10 text-center px-4">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">Embassy Eats</h1>
          <p className="text-xl text-slate-200 mb-8">Authentic dishes from DC's diplomatic community</p>
          <div className="max-w-xl mx-auto mb-6"><div className="relative"><Search className="absolute left-4 top-1/2 -translate-y-1/2" /><input type="text" placeholder="Search recipes..." className="w-full pl-12 pr-4 py-4 rounded-full bg-white/10 border border-white/20 text-white placeholder-slate-300" /></div></div>
          <div className="flex flex-wrap justify-center gap-2">{['Italy', 'France', 'China', 'Colombia', 'Canada', 'Mexico'].map(c => <button key={c} onClick={() => onCountry(c)} className="px-4 py-2 rounded-full bg-white/10 text-white hover:bg-orange-500">{c}</button>)}</div>
        </div>
      </section>
      <section className="py-16 px-4"><div className="max-w-7xl mx-auto"><h2 className="text-3xl font-bold mb-8">Featured Recipes</h2><div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">{recipes.slice(0, 6).map(r => <RecipeCard key={r.id} recipe={r} />)}</div></div></section>
      <section className="py-16 px-4 bg-orange-50 dark:bg-slate-800/50"><div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8"><div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl p-8 text-white"><TrendingUp className="h-12 w-12 mb-4" /><h3 className="text-2xl font-bold mb-4">Play Food Trivia!</h3><button onClick={onTrivia} className="bg-white text-orange-600 px-6 py-3 rounded-full">Start Playing</button></div><div className="bg-gradient-to-br from-amber-400 to-yellow-500 rounded-2xl p-8 text-slate-900"><Users className="h-12 w-12 mb-4" /><h3 className="text-2xl font-bold mb-4">Go Premium</h3><button onClick={onMembership} className="bg-slate-900 text-white px-6 py-3 rounded-full">Learn More</button></div></div></section>
      <section className="py-16 px-4"><div className="max-w-7xl mx-auto"><h2 className="text-3xl font-bold mb-8">Featured Embassies</h2><div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">{embassies.map(e => <div key={e.id} className="cursor-pointer" onClick={() => onCountry(e.country)}><div className="aspect-square rounded-xl overflow-hidden mb-2"><img src={e.image} className="w-full h-full object-cover" /></div><p className="text-center">{e.flag} {e.country}</p></div>)}</div></div></section>
    </div>
  );
}

function RecipeCard({ recipe }: { recipe: Recipe }) {
  const [saved, setSaved] = useState(false);
  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-lg">
      <div className="relative h-48"><img src={recipe.image} className="w-full h-full object-cover" />{recipe.isPremium && <div className="absolute top-3 right-3 premium-gradient px-3 py-1 rounded-full text-sm"><Lock className="h-3 w-3 inline" /> Premium</div>}<button onClick={() => setSaved(!saved)} className="absolute top-3 left-3 p-2 rounded-full bg-white/80"><Heart className={`h-4 w-4 ${saved ? 'fill-red-500 text-red-500' : 'text-slate-600'}`} /></button></div>
      <div className="p-5">
        <div className="flex items-center gap-2 mb-2"><span className="text-2xl">{recipe.flag}</span><span className="text-sm text-slate-500">{recipe.country}</span>{recipe.temperature === 'Hot' && <Flame className="h-4 w-4 text-orange-500 ml-auto" />}{recipe.temperature === 'Cold' && <Snowflake className="h-4 w-4 text-blue-500 ml-auto" />}</div>
        <h3 className="font-bold text-lg mb-2">{recipe.title}</h3>
        <p className="text-sm text-slate-500 mb-4">{recipe.description}</p>
        <div className="flex items-center justify-between text-sm text-slate-500"><div><Clock className="h-4 w-4 inline mr-1" />{recipe.prepTime}</div><span className="px-2 py-1 bg-slate-100 dark:bg-slate-700 rounded">{recipe.difficulty}</span></div>
      </div>
    </div>
  );
}

function RecipesPage() {
  const [sel, setSel] = useState<Recipe | null>(null);
  return (<div className="max-w-7xl mx-auto px-4 py-8"><h1 className="text-4xl font-bold mb-8">All Recipes</h1><div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">{recipes.map(r => <div key={r.id} onClick={() => setSel(r)}><RecipeCard recipe={r} /></div>)}</div>{sel && <RecipeModal recipe={sel} onClose={() => setSel(null)} />}</div>);
}

function RecipeModal({ recipe, onClose }: { recipe: Recipe; onClose: () => void }) {
  return (<div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50" onClick={onClose}><div className="bg-white dark:bg-slate-800 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-auto" onClick={e => e.stopPropagation()}><div className="relative h-64"><img src={recipe.image} className="w-full h-full object-cover" /><button onClick={onClose} className="absolute top-4 right-4 p-2 bg-white/80 rounded-full"><X className="h-5 w-5" /></button></div><div className="p-6"><div className="flex items-center gap-3 mb-4"><span className="text-3xl">{recipe.flag}</span><div><h2 className="text-2xl font-bold">{recipe.title}</h2><p className="text-slate-500">{recipe.embassy}</p></div></div><p className="mb-6">{recipe.description}</p><div className="bg-orange-50 dark:bg-orange-900/20 p-4 rounded-lg mb-6"><h4 className="font-semibold mb-2">📖 Cultural Story</h4><p className="text-sm">{recipe.story}</p></div><div className="grid grid-cols-3 gap-4 mb-6 text-center"><div className="bg-slate-100 dark:bg-slate-700 p-3 rounded-lg"><Clock className="h-5 w-5 mx-auto mb-1" /><p className="text-xs">Prep</p><p className="font-semibold">{recipe.prepTime}</p></div><div className="bg-slate-100 dark:bg-slate-700 p-3 rounded-lg"><Flame className="h-5 w-5 mx-auto mb-1" /><p className="text-xs">Cook</p><p className="font-semibold">{recipe.cookTime}</p></div><div className="bg-slate-100 dark:bg-slate-700 p-3 rounded-lg"><Users className="h-5 w-5 mx-auto mb-1" /><p className="text-xs">Serves</p><p className="font-semibold">{recipe.servings}</p></div></div><h3 className="font-bold text-lg mb-3">Ingredients</h3><ul className="list-disc list-inside mb-6">{recipe.ingredients.map((ing, i) => <li key={i}>{ing}</li>)}</ul><h3 className="font-bold text-lg mb-3">Steps</h3><ol className="list-decimal list-inside">{recipe.steps.map((step, i) => <li key={i} className="mb-1">{step}</li>)}</ol></div></div></div>);
}

function TriviaPage() {
  const [q, setQ] = useState(0);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [selected, setSelected] = useState<string | null>(null);
  const [show, setShow] = useState(false);
  const [over, setOver] = useState(false);
  const Q = triviaQuestions[q];
  const answer = (a: string) => { if (show) return; setSelected(a); setShow(true); if (a === Q.correctAnswer) setScore(score + 1); else setLives(lives - 1); setTimeout(() => { setShow(false); setSelected(null); if (lives - (a !== Q.correctAnswer ? 1 : 0) <= 0) setOver(true); else if (q < triviaQuestions.length - 1) setQ(q + 1); else setOver(true); }, 2000); };
  if (over) return (<div className="max-w-2xl mx-auto px-4 py-16 text-center"><h2 className="text-4xl font-bold mb-4">{score >= 4 ? '🎉 Congratulations!' : 'Game Over!'}</h2><p className="text-2xl mb-8">{score}/{triviaQuestions.length}</p>{score >= 4 && <div className="bg-gradient-to-r from-amber-400 to-yellow-500 p-6 rounded-2xl mb-8"><h3 className="text-xl font-bold">🌟 Premium Recipe Unlocked!</h3></div>}<button onClick={() => { setQ(0); setScore(0); setLives(3); setOver(false); }} className="bg-orange-600 text-white px-8 py-3 rounded-full">Play Again</button></div>);
  return (<div className="max-w-2xl mx-auto px-4 py-8"><div className="flex items-center justify-between mb-8"><h1 className="text-3xl font-bold">🍽️ Guess the Country</h1><div className="flex gap-1">{Array(3).fill(0).map((_, i) => <span key={i} className="text-2xl">{i < lives ? '❤️' : '🖤'}</span>)}</div></div><div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg"><img src={Q.image} className="w-full h-64 object-cover" /><div className="p-6"><p className="text-center text-lg mb-6">Which country does this dish come from?</p><div className="grid grid-cols-2 gap-3">{Q.options.map(o => <button key={o} onClick={() => answer(o)} disabled={show} className={`p-4 rounded-xl font-medium ${show && o === Q.correctAnswer ? 'bg-green-500 text-white' : show && selected === o && o !== Q.correctAnswer ? 'bg-red-500 text-white' : 'bg-slate-100 dark:bg-slate-700'}`}>{o}</button>)}</div></div></div><p className="text-center mt-4 text-slate-500">Question {q + 1} of {triviaQuestions.length}</p></div>);
}

function EmbassiesPage({ onClick }: { onClick: (c: string) => void }) {
  return (<div className="max-w-7xl mx-auto px-4 py-8"><h1 className="text-4xl font-bold mb-8">Embassy Culinary Partners</h1><div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">{embassies.map(e => <div key={e.id} className="bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-lg"><div className="relative h-48"><img src={e.image} className="w-full h-full object-cover" /><div className="absolute inset-0 bg-gradient-to-t from-black/60" /><div className="absolute bottom-4 left-4"><span className="text-4xl">{e.flag}</span><h3 className="text-xl font-bold text-white">{e.country}</h3></div></div><div className="p-5"><h4 className="font-semibold mb-2">{e.name}</h4><p className="text-sm text-slate-500 mb-4">{e.description}</p><button onClick={() => onClick(e.country)} className="w-full bg-orange-600 text-white py-2 rounded-lg">Explore Recipes</button></div></div>)}</div></div>);
}

function MembershipPage({ onJoin }: { onJoin: () => void }) {
  return (<div className="max-w-4xl mx-auto px-4 py-16"><div className="text-center mb-12"><h1 className="text-4xl font-bold mb-4">Join Embassy Eats Premium</h1><p className="text-xl text-slate-600">Unlock the full world of diplomatic dining</p></div><div className="grid md:grid-cols-2 gap-8"><div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-lg"><h3 className="text-2xl font-bold mb-4">Free</h3><p className="text-4xl font-bold mb-6">$0<span className="text-lg font-normal">/mo</span></p><ul className="space-y-3 mb-8"><li>✅ Basic recipes</li><li>✅ Search by cuisine</li><li>✅ Food trivia</li><li className="text-slate-400">❌ Premium recipes</li></ul><button className="w-full bg-slate-200 py-3 rounded-lg">Current Plan</button></div><div className="bg-gradient-to-br from-amber-400 to-yellow-500 rounded-2xl p-8 shadow-lg"><h3 className="text-2xl font-bold mb-4">Premium</h3><p className="text-4xl font-bold mb-2">$39.99<span className="text-lg">/yr</span></p><p className="text-slate-700 mb-6">or $3.99/mo</p><ul className="space-y-3 mb-8"><li>✅ All free features</li><li>✅ Exclusive recipes</li><li>✅ Meal plans</li><li>✅ Cooking classes</li></ul><button onClick={onJoin} className="w-full bg-slate-900 text-white py-3 rounded-lg">Go Premium</button></div></div></div>);
}

function PremiumModal({ onClose }: { onClose: () => void }) {
  return (<div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50" onClick={onClose}><div className="bg-white dark:bg-slate-800 rounded-2xl max-w-md w-full p-8 text-center" onClick={e => e.stopPropagation()}><Lock className="h-16 w-16 mx-auto mb-4 text-amber-500" /><h2 className="text-2xl font-bold mb-4">Premium Content</h2><p className="text-slate-600 mb-6">Unlock unlimited access!</p><button className="w-full bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-900 font-semibold py-3 rounded-lg mb-3">$39.99/year</button><button onClick={onClose} className="text-slate-500">Maybe later</button></div></div>);
}

export default App;
