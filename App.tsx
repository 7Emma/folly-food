import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { BackHandler, StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { CartProvider } from './app/cart-context';
import { BottomNav } from './app/components/BottomNav';
import { CartScreen } from './app/screens/Cart';
import { HomeScreen } from './app/screens/Home';
import { OnboardingScreen } from './app/screens/Onboarding';
import { ProductScreen } from './app/screens/Product';
import { ProfileScreen } from './app/screens/Profile';
import { RestaurantScreen } from './app/screens/Restaurant';
import { TrackingScreen } from './app/screens/Tracking';
import { MenuItem, Restaurant } from './app/data';

type RouteName =
  | 'Onboarding'
  | 'Home'
  | 'Restaurant'
  | 'Product'
  | 'Cart'
  | 'Tracking'
  | 'Profile';

type Route =
  | { name: 'Onboarding' }
  | { name: 'Home' }
  | { name: 'Restaurant'; params: { restaurant: Restaurant } }
  | { name: 'Product'; params: { restaurant: Restaurant; item: MenuItem } }
  | { name: 'Cart' }
  | { name: 'Tracking' }
  | { name: 'Profile' };

function App() {
  const [stack, setStack] = useState<Route[]>([{ name: 'Onboarding' }]);

  const current = stack[stack.length - 1];

  const navigate = useCallback((route: Route) => {
    setStack((prev) => [...prev, route]);
  }, []);

  const goBack = useCallback(() => {
    setStack((prev) => (prev.length > 1 ? prev.slice(0, -1) : prev));
    return true;
  }, []);

  // Handle Android hardware back
  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', goBack);
    return () => sub.remove();
  }, [goBack]);

  const setRoot = useCallback((name: RouteName) => {
    setStack([{ name } as Route]);
  }, []);

  const content = useMemo(() => {
    switch (current.name) {
      case 'Onboarding':
        return (
          <OnboardingScreen
            navigateHome={() => setRoot('Home')}
          />
        );
      case 'Home':
        return (
          <HomeScreen
            toRestaurant={(restaurant) => navigate({ name: 'Restaurant', params: { restaurant } })}
          />
        );
      case 'Restaurant':
        return (
          <RestaurantScreen
            restaurant={current.params.restaurant}
            toItem={(item) =>
              navigate({
                name: 'Product',
                params: { restaurant: current.params.restaurant, item },
              })
            }
            goBack={goBack}
          />
        );
      case 'Product':
        return (
          <ProductScreen
            restaurant={current.params.restaurant}
            item={current.params.item}
            goBack={goBack}
            toCart={() => navigate({ name: 'Cart' })}
          />
        );
      case 'Cart':
        return <CartScreen goBack={goBack} />;
      case 'Tracking':
        return <TrackingScreen />;
      case 'Profile':
        return <ProfileScreen />;
      default:
        return null;
    }
  }, [current, goBack, navigate, setRoot]);

  const showTabs = current.name !== 'Onboarding';

  return (
    <SafeAreaProvider>
      <CartProvider>
        <StatusBar barStyle="dark-content" />
        {content}
        {showTabs ? (
          <BottomNav
            current={current.name}
            setRoute={(name) => {
              if (name === 'Home') setRoot('Home');
              else navigate({ name } as Route);
            }}
            goToCart={() => navigate({ name: 'Cart' })}
          />
        ) : null}
      </CartProvider>
    </SafeAreaProvider>
  );
}

export default App;
