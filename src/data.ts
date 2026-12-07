export type Pet = 'Dog' | 'Cat' | 'Bird' | 'Fish'
export type Kind = 'bag' | 'toy' | 'bowl' | 'treat' | 'bed' | 'tank' | 'brush'
export type Life = 'Puppy / Kitten' | 'Adult' | 'Senior' | 'All ages'

export interface Product {
  id: string
  name: string
  brand: string
  pet: Pet
  kind: Kind
  life: Life
  diet: string
  price: number
  rating: number
  reviews: number
  tone: string
  blurb: string
  ingredients: string
  feeding: string
  sizes: string[]
  tags: string[]
  isNew?: boolean
}

export const PETS: Pet[] = ['Dog', 'Cat', 'Bird', 'Fish']
export const LIVES: Life[] = ['Puppy / Kitten', 'Adult', 'Senior', 'All ages']
export const DIETS = ['Grain-free', 'Sensitive skin', 'High protein', 'Weight care', 'None']

export const PRODUCTS: Product[] = [
  { id: 'p1', name: 'Oat & Salmon Daily Bowl', brand: 'Hearth', pet: 'Dog', kind: 'bag', life: 'Adult', diet: 'Sensitive skin', price: 1899, rating: 4.9, reviews: 612, tone: '#F4C7B8', blurb: 'Gentle, omega-rich kibble made for itchy, sensitive coats.', ingredients: 'Salmon, oats, sweet potato, flaxseed, fish oil, chicory root.', feeding: '1 cup per 5 kg body weight, split over two meals.', sizes: ['1.5 kg', '4 kg', '10 kg'], tags: ['itchy skin', 'coat', 'salmon'], isNew: true },
  { id: 'p2', name: 'Puppy Pillow Treats', brand: 'Nibbly', pet: 'Dog', kind: 'treat', life: 'Puppy / Kitten', diet: 'None', price: 449, rating: 4.8, reviews: 301, tone: '#F6D58E', blurb: 'Soft, tiny training bites that puppies lose their minds over.', ingredients: 'Chicken, brown rice, pumpkin, honey, rosemary.', feeding: 'Up to 10 treats per day for puppies under 6 months.', sizes: ['100 g', '250 g'], tags: ['training', 'puppy'] },
  { id: 'p3', name: 'Cloud Nap Orthopedic Bed', brand: 'Snug', pet: 'Dog', kind: 'bed', life: 'Senior', diet: 'None', price: 4299, rating: 4.9, reviews: 188, tone: '#CFE0C8', blurb: 'Memory-foam support for stiff joints, with a washable cover.', ingredients: 'Memory foam core, recycled-fibre cover, non-slip base.', feeding: 'Machine wash cover at 30°C.', sizes: ['M', 'L', 'XL'], tags: ['joint', 'senior', 'sleep'] },
  { id: 'p4', name: 'Bouncy Boop Ball Set', brand: 'Wagsworth', pet: 'Dog', kind: 'toy', life: 'All ages', diet: 'None', price: 699, rating: 4.7, reviews: 420, tone: '#E9A27F', blurb: 'Three natural-rubber balls that bounce unpredictably.', ingredients: 'Natural rubber, non-toxic dye.', feeding: 'Supervise play. Replace if cracked.', sizes: ['S', 'M', 'L'], tags: ['fetch', 'chew'] },
  { id: 'p5', name: 'Whisker Feast Chicken Pâté', brand: 'Hearth', pet: 'Cat', kind: 'bowl', life: 'Adult', diet: 'High protein', price: 129, rating: 4.9, reviews: 893, tone: '#F4C7B8', blurb: 'Silky, high-protein pâté with 92% real chicken.', ingredients: 'Chicken, chicken broth, chicken liver, taurine, minerals.', feeding: '1 pouch per 2 kg body weight daily.', sizes: ['85 g', '12 pack'], tags: ['wet food', 'protein'], isNew: true },
  { id: 'p6', name: 'Feather Chase Wand', brand: 'Pounce', pet: 'Cat', kind: 'toy', life: 'All ages', diet: 'None', price: 399, rating: 4.8, reviews: 256, tone: '#CFE0C8', blurb: 'Bamboo wand with replaceable feather and bell tips.', ingredients: 'Bamboo, natural feathers, cotton cord.', feeding: 'Store out of reach after play.', sizes: ['One size'], tags: ['play', 'indoor'] },
  { id: 'p7', name: 'Hairball Relief Crunch', brand: 'Nibbly', pet: 'Cat', kind: 'bag', life: 'Adult', diet: 'Weight care', price: 1599, rating: 4.6, reviews: 174, tone: '#F6D58E', blurb: 'Light, fibre-rich kibble that keeps indoor cats lean.', ingredients: 'Turkey, pea fibre, cranberry, psyllium, taurine.', feeding: '40 g per 3 kg body weight daily.', sizes: ['1 kg', '3 kg'], tags: ['hairball', 'indoor'] },
  { id: 'p8', name: 'Kitten Cuddle Cave', brand: 'Snug', pet: 'Cat', kind: 'bed', life: 'Puppy / Kitten', diet: 'None', price: 1899, rating: 4.9, reviews: 97, tone: '#E9A27F', blurb: 'A felted hideaway that smells like safe and sleepy.', ingredients: 'Merino-blend felt, cotton lining.', feeding: 'Spot clean only.', sizes: ['S', 'M'], tags: ['sleep', 'kitten'] },
  { id: 'p9', name: 'Sunny Seed Medley', brand: 'Chirp', pet: 'Bird', kind: 'bag', life: 'All ages', diet: 'None', price: 549, rating: 4.7, reviews: 143, tone: '#F6D58E', blurb: 'Millet, sunflower and dried fruit for budgies and finches.', ingredients: 'Millet, canary seed, sunflower, dried papaya.', feeding: '1 tbsp per bird daily plus fresh greens.', sizes: ['500 g', '2 kg'], tags: ['seed', 'budgie'] },
  { id: 'p10', name: 'Swing & Sing Perch', brand: 'Chirp', pet: 'Bird', kind: 'toy', life: 'All ages', diet: 'None', price: 349, rating: 4.5, reviews: 66, tone: '#CFE0C8', blurb: 'Natural wood swing with a mirror and a tiny bell.', ingredients: 'Untreated wood, stainless steel.', feeding: 'Wipe weekly with a damp cloth.', sizes: ['One size'], tags: ['perch', 'enrichment'] },
  { id: 'p11', name: 'Glow Flake Fish Food', brand: 'Ripple', pet: 'Fish', kind: 'bag', life: 'All ages', diet: 'None', price: 299, rating: 4.8, reviews: 212, tone: '#BFD8E6', blurb: 'Colour-enhancing flakes that do not cloud the water.', ingredients: 'Krill, spirulina, wheat germ, vitamin C.', feeding: 'A pinch twice daily; remove uneaten food.', sizes: ['50 g', '200 g'], tags: ['flakes', 'colour'] },
  { id: 'p12', name: 'Bubble Garden 20L Tank', brand: 'Ripple', pet: 'Fish', kind: 'tank', life: 'All ages', diet: 'None', price: 5499, rating: 4.7, reviews: 54, tone: '#BFD8E6', blurb: 'A starter tank with quiet filter, LED light and hideaway.', ingredients: 'Glass, ABS, LED, sponge filter.', feeding: 'Cycle for 2 weeks before adding fish.', sizes: ['20 L', '40 L'], tags: ['starter', 'aquarium'] },
  { id: 'p13', name: 'Silky Slicker Brush', brand: 'Wagsworth', pet: 'Dog', kind: 'brush', life: 'All ages', diet: 'None', price: 549, rating: 4.8, reviews: 330, tone: '#F4C7B8', blurb: 'Self-cleaning slicker that lifts shedding fur in one press.', ingredients: 'Soft pins, ergonomic handle.', feeding: 'Brush 3 times a week.', sizes: ['S', 'L'], tags: ['grooming', 'shedding'] },
  { id: 'p14', name: 'Senior Joint Chews', brand: 'Hearth', pet: 'Dog', kind: 'treat', life: 'Senior', diet: 'None', price: 899, rating: 4.7, reviews: 205, tone: '#CFE0C8', blurb: 'Glucosamine chews with turmeric for slower, happier walks.', ingredients: 'Chicken, glucosamine, turmeric, green-lipped mussel.', feeding: '1 chew per 10 kg daily.', sizes: ['30 chews', '90 chews'], tags: ['joint', 'senior'] },
]

export const SERVICES = [
  { id: 's1', name: 'Bubble Bath & Blow-dry', price: 999, mins: 60, includes: ['Warm bath', 'Blow-dry', 'Ear clean', 'Nail trim'] },
  { id: 's2', name: 'Full Fluff Groom', price: 1699, mins: 105, includes: ['Everything in Bath', 'Breed haircut', 'De-shedding', 'Bandana'] },
  { id: 's3', name: 'Vet Check-in', price: 799, mins: 30, includes: ['Wellness exam', 'Weight check', 'Diet advice', 'Care plan'] },
  { id: 's4', name: 'Puppy School', price: 1299, mins: 45, includes: ['Sit, stay, recall', 'Leash manners', 'Social play', 'Take-home guide'] },
]

export const GUIDES = [
  { id: 'g1', title: 'Why is my dog scratching? A calm guide to itchy skin', mins: 6, tag: 'Health', tone: '#F4C7B8' },
  { id: 'g2', title: 'Your first week with a kitten, day by day', mins: 8, tag: 'New pet', tone: '#F6D58E' },
  { id: 'g3', title: 'Reading food labels: what the first five ingredients tell you', mins: 5, tag: 'Nutrition', tone: '#CFE0C8' },
  { id: 'g4', title: 'Setting up a first aquarium without losing a single fish', mins: 7, tag: 'Fish', tone: '#BFD8E6' },
]

export const COMMUNITY = [
  { id: 'c1', name: 'Biscuit', owner: 'Aarav', breed: 'Indie dog', tone: '#F6D58E' },
  { id: 'c2', name: 'Mochi', owner: 'Riya', breed: 'Persian cat', tone: '#F4C7B8' },
  { id: 'c3', name: 'Pip', owner: 'Dev', breed: 'Budgerigar', tone: '#CFE0C8' },
  { id: 'c4', name: 'Nala', owner: 'Meera', breed: 'Labrador', tone: '#E9A27F' },
  { id: 'c5', name: 'Orbit', owner: 'Kabir', breed: 'Betta', tone: '#BFD8E6' },
]

export const inr = (n: number) => '₹' + n.toLocaleString('en-IN')
