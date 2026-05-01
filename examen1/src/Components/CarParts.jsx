import { useState, useEffect } from 'react';
import './CarParts.css';

const CarParts = () => {
    const [articles, setArticles] = useState([]);
    const [displayedCount, setDisplayedCount] = useState(10);
    const [totalCount, setTotalCount] = useState(0);
    const [searchTerm, setSearchTerm] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchCarParts = async () => {
            setLoading(true);
            setError(null);

            try {
                const response = await fetch(
                    'https://api.jsonbin.io/v3/b/69e535e236566621a8ce210a',
                    {
                        headers: {
                            'X-Access-Key': import.meta.env.VITE_JSONBIN_ACCESS_KEY
                        }
                    }
                );

                if (!response.ok) {
                    throw new Error('Error al obtener los datos del API');
                }

                const data = await response.json();
                setArticles(data.record.articles);
                setTotalCount(data.record.countArticles);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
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

    if (loading) {
        return (
            <section id="car-parts">
                <div className="loading">
                    <p>Cargando repuestos...</p>
                </div>
            </section>
        );
    }

    if (error) {
        return (
            <section id="car-parts">
                <div className="error">
                    <p>Error: {error}</p>
                </div>
            </section>
        );
    }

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

            {displayedArticles.length === 0 ? (
                <div className="empty-state">
                    <p>
                        No se encontraron repuestos{searchTerm ? ` para "${searchTerm}"` : ''}.
                    </p>
                </div>
            ) : (
                <>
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
                                Mostrando {displayedArticles.length} de {filteredArticles.length} artículos
                            </p>
                        </div>
                    )}
                </>
            )}
        </section>
    );
}

export default CarParts;