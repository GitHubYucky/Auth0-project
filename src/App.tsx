import React from "react";
import { useAuth0 } from "@auth0/auth0-react";
import { Route, BrowserRouter as Router, Switch } from "react-router-dom";
import { ProtectedRoute } from "./components/auth/ProtectedRoute.tsx";
import Home from "./pages/Home.tsx";
import Profile from "./pages/Profile.tsx";
import Support from "./pages/Support.tsx";
import { Layout } from "./components/layout/Layout.tsx";

const App: React.FC = () => {
  const { isLoading } = useAuth0();
  if (isLoading) {
    return <p></p>;
  }

  return (
    <Router>
      <Layout>
        <Switch>
          <Route path="/" exact component={Home} />
          <ProtectedRoute path="/profile" component={Profile} />
          <Route path="/support" exact component={Support} />
        </Switch>
      </Layout>
    </Router>
  );
};

export default App;
