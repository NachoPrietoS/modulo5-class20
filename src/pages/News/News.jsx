import { Typography } from "@mui/material";
import axios from "axios";
import { useEffect, useState } from "react"

const News = () => {
    const [articles, setArticles] = useState();
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const query = 'chile';
    const url = `https://newsapi.org/v2/everything?q=${query}&language=es&apiKey=${import.meta.env.VITE_API_KEY}`

    useEffect(()=>{
        const fetchNews = async () => {
            try {
                const response = await axios.get(url);
                setArticles(response.data.articles);
                console.log(response.data.articles)
            } catch (error) {
                console.error('error al cargar las noticias', error);
                setError(error)
            } finally{
                setLoading(false);
            }
        }

        fetchNews()
    }, [])

    if (loading) return <p>Cargando noticias...</p>
    if (error) return <p>Erro al cargar noticias: {error.message}</p>

    return (
        <>
        <Typography>Ultimas noticias</Typography>
        <ul>
            {articles && articles.map(article => )}
        </ul>
        </>
    )
}

export default News