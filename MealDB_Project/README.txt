MEAL FINDER - THEMEALDB API PROJECT
===================================

PROJECT FILES
-------------
1. index.html  - Website structure
2. style.css  - Website design and responsive layout
3. script.js  - API request, search function, and meal display

HOW TO RUN
----------
1. Extract the ZIP file.
2. Open the MealDB_Project folder.
3. Open index.html in a modern web browser.
4. The page automatically searches for "chicken".
5. Enter another meal name in the search box and click Search.

API USED
--------
TheMealDB search-by-name endpoint:

https://www.themealdb.com/api/json/v1/1/search.php?s=chicken

The search term is added to the URL dynamically.
The website uses the first five meals returned by the API.
Meal images are loaded from each result's strMealThumb field.

NOTE
----
An internet connection is required because the website fetches data
and images from TheMealDB. You can also run the folder using the
VS Code Live Server extension.
