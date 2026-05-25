import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import ArticleCard from './App.jsx'

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <ArticleCard />
        <ArticleCard />
        <ArticleCard />
    </StrictMode>
)
