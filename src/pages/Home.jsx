import { Link } from "react-router-dom";

function Home() {
    const links = [
        {title: 'Counter App', path: '/counter'},
        {title: 'useMemo Hook', path: '/use-memo'},
        {title: 'useCallback Hook', path: '/use-callback'},
        {title: 'useContext Hook', path: '/use-context'},
        {title: 'useRef Hook', path: '/use-ref'},
        {title: 'Infinite Scroll', path: '/infinite-scroll'},
        {title: 'Debounce Search', path: '/debounce-search'},
        {title: 'Multi-Step Form', path: '/multi-step-form'},
        // {title: 'React.memo for component', path: '/react-memo'},
        
    ];
    return (
        <>
            <h1>Home</h1>

            {links.map((link) => {
                return (
                    <Link key={`link`+link.path} to={link.path}>{link.title}</Link>
                )
            })}
        </>
    )
}

export default Home;
