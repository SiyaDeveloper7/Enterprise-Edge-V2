import React from 'react';
import BaseScreen from '../../shared/components/base-screen.component';
import WalletCard from "./components/wallet.card";
import { FloatingActionButton } from '../../shared/components/fab';

const WalletScreen = (): React.JSX.Element => {
    return (
        <BaseScreen showHeader={true}>
            <WalletCard />
            <FloatingActionButton />
        </BaseScreen>
    );
}
export default WalletScreen;
