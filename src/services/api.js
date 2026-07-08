<<<<<<< HEAD
const API_URL = "https://www.themealdb.com/api/json/v1/1/filter.php?a=Chile";

export async function obtenerPlatos() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("No se pudo obtener el menú.");
        }

        const data = await response.json();

        if (!data.meals) {
            return [];
        }

        return data.meals.map((plato) => ({
            idMeal: plato.idMeal,
            strMeal: plato.strMeal,
            strMealThumb: plato.strMealThumb,
            precio: 0,
            disponible: true,
        }));
    } catch (error) {
        console.error("Error al consumir la API:", error);
        throw error;
    }
}
=======
export const getPlatos = async () => {
    try {
        const response = await
            fetch('https://www.themealdb.com/api/json/v1/1/filter.php?a=Chile');
        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status}`);
        }
        return await response.json();
    } catch (error) {
        console.error("Error en el servicio de productos:", error);
        throw error;
    }
};
>>>>>>> 37ff331388af33e5a996d0c8825aa390baa1cea4
