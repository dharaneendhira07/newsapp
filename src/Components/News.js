import { useEffect, useState } from "react"
import { Badge } from "react-bootstrap"
import NewsList from "./NewsList";



const News = () => {
    const[articles,setArticles] = useState([]);

    useEffect(() => {
        let url = `https://newsapi.org/v2/top-headlines?country=us&apiKey=${process.env.REACT_APP_API_KEY}`;
        fetch(url)
        .then(response => response.json())
        .then(data => setArticles(data.articles))
    },[])
  return (
    <div>
      <h2 className="text-center mt-3"><Badge bg="success">Latest</Badge> <span><Badge bg="info">NEWS</Badge></span></h2>
     
      {articles.map(
        (news,index) => {
        return <NewsList key={index}
            title={news.title}
            description={news.description}
            src={news.urlToImage}
            url={news.url}
        />
      }
    )}

    </div>
  )
}

export default News