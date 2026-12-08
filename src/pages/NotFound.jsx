import { ThemeToggle } from "../components/ThemeToggle";
export const NotFound = () => {
    return (
        <div className= "flex justify-center items-center h-screen bg-background text-foreground">
            <h1>404 - Page Not Found</h1>
            <ThemeToggle />
        </div>
    );
};