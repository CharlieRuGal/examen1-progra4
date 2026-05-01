import { useState, useEffect } from 'react';
import './CarParts.css';

const CarParts = () => {
    const [articles, setArticles] = useState([]);
    const [displayedCount, setDisplayedCount] = useState(10);
    const [totalCount, setTotalCount] = useState(0);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const fetchCarParts = async () => {
            const response = await fetch(
                'https://api.jsonbin.io/v3/b/69e535e236566621a8ce210a',
                {
                    headers: {
                        'X-Access-Key':import.meta.env.VITE_JSONBIN_ACCESS_KEY
                    }
                }
            );

            const data = await response.json();
            setArticles(data.record.articles);
            setTotalCount(data.record.countArticles);
        };

        fetchCarParts();
    }, []);

    const filteredArticles = articles.filter((article) =>
        article.articleProductName
            .toLowerCase()
            .includes(searchTerm.toLowerCase())
    );

    const displayedArticles = filteredArticles.slice(0, displayedCount);
    const hasMoreArticles = displayedCount < filteredArticles.length;

    const handleLoadMore = () => {
        setDisplayedCount(displayedCount + 10);
    };

    const handleSearchChange = (event) => {
        setSearchTerm(event.target.value);
        setDisplayedCount(10);
    };

    return (
        <section id="car-parts">
            <h1>Repuestos de Carro</h1>
            <p>Total de artículos disponibles: {totalCount}</p>

            <div className="search-bar">
                <input
                    type="text"
                    placeholder="Buscar por nombre del repuesto"
                    value={searchTerm}
                    onChange={handleSearchChange}
                />
            </div>

            <div className="articles-grid">
                {displayedArticles.map((article) => (
                    <div key={article.articleId} className="article-card">
                        <div className="article-image">
                            <img src={article.s3image} alt={article.articleProductName} />
                        </div>
                        <div className="article-info">
                            <h3>{article.articleProductName}</h3>
                            <p><strong>Código:</strong> {article.articleNo}</p>
                            <p><strong>Proveedor:</strong> {article.supplierName}</p>
                            <p><strong>ID Artículo:</strong> {article.articleId}</p>
                        </div>
                    </div>
                ))}
            </div>

            {hasMoreArticles && (
                <div className="load-more-container">
                    <button className="load-more-btn" onClick={handleLoadMore}>
                        Ver más
                    </button>
                    <p className="articles-counter">
                        Mostrando {displayedArticles.length} de {articles.length} artículos
                    </p>
                </div>
            )}
        </section>
    );
}

export default CarParts;