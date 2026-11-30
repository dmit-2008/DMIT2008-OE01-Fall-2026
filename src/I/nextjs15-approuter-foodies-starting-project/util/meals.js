const BASE_URL = 'http://localhost:5000'

// get all meals
export const getMeals  = async () => {
    const data = await fetch(`${BASE_URL}/meals`)
    const meals = await data.json()
    return meals
}

// get single meal record base from slug
export const getMeal = async (slug) => {
    const data = await fetch(`${BASE_URL}/meals/?slug=${slug}`)
    const meal = await data.json()
    console.log("MEAL ITEM", meal)
    return meal
}
