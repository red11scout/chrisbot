import { Switch, Route } from "wouter";
import { Toaster } from "sonner";
import Home from "./pages/Home";
import Scoping from "./pages/Scoping";
import Review from "./pages/Review";

export default function App() {
  return (
    <>
      <Toaster position="top-right" richColors />
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/session/:sessionId" component={Scoping} />
        <Route path="/session/:sessionId/:section" component={Scoping} />
        <Route path="/review/:sessionId" component={Review} />
        <Route>
          <div className="min-h-screen flex items-center justify-center">
            <p className="text-muted-foreground">Page not found.</p>
          </div>
        </Route>
      </Switch>
    </>
  );
}
