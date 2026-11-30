import { Suspense } from 'react';
import Image from 'next/image';

import { getMeal } from '../../../util/meals'
import classes from './page.module.css';

async function Meal(mealSlug) {
    // console.log("MEAL SLUG", mealSlug)
    const meal = await getMeal(mealSlug.slug);
    // console.log("GENERATE MEAL DATA", meal)

    let image = ""
    let title = "" 
    let creator = ""
    let creator_email = ""
    let summary = ""

    meal.map((item) => {
        image = item.image;
        title = item.title;
        creator = item.creator;
        summary = item.summary;
    })

    return (
        <>
            <header className={classes.header}>
                <div className={classes.image}>
                    <Image
                        src={`http://localhost:3000/images/${image}`}
                        alt={title}
                        fill
                    />
                </div>
                <div className={classes.headerText}>
                    <h1>{title}</h1>
                    <p className={classes.creator}>
                        by <a href={`mailto:${creator_email}`}>{creator}</a>
                    </p>
                    <p className={classes.summary}>{summary}</p>
                </div>
            </header>
        </>
    );
}

export default function MealDetailsPage({ params }) {

    const mealSlug = params.mealSlug
    console.log("ITEM SLUG", mealSlug)

    return (
        <>
            <header className={classes.header}>
                {/* <div className={classes.headerText}>{mealSlug}</div> */}
            </header>
            <main>
                <Suspense fallback={<p className={classes.loading}>Fetching meals...</p>}>
                    <Meal slug={mealSlug} />
                </Suspense>
            </main>
        </>
    );
}
