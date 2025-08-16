import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import BaseScreen from '../../shared/components/base-screen.component';
import TopUpCardCard from "./components/top-up-card.card";
import Carousel from 'react-native-reanimated-carousel';
import { GovPayCardModel } from '../../models/gov-pay-card.model';
import { GovPayData } from '../../data/gov-pay.data';
import { Avatar, Card, Paragraph } from 'react-native-paper';
import { shadowStyle } from '../../shared/styles/styles';
import ImageSlider from './components/image-slider.component';
import { CarouselRenderItemInfo } from 'react-native-reanimated-carousel/lib/typescript/types';
import { FloatingActionButton } from '../../shared/components/fab';

const HomeScreen = (): React.JSX.Element => {

    let govPayData: GovPayCardModel[] = GovPayData;
    govPayData.push({
        icon: 'alert',
        title: 'Report Incident',
        description: ''
    })

    const PAGE_WIDTH = Dimensions.get('window').width;
    const PAGE_HEIGHT = Dimensions.get('window').height;
    const COUNT = govPayData.length;
    const baseOptions =
        ({
            vertical: false,
            width: PAGE_WIDTH / COUNT,
            height: PAGE_HEIGHT,
            style: {
                width: PAGE_WIDTH,
            },
        } as const);

    return (
        <BaseScreen showHeader={true}>
            <TopUpCardCard />
            <View style={{ position: 'absolute', top: 115, width: Dimensions.get('window').width, ...shadowStyle }}>
                <ImageSlider />
            </View>
            <View>
                <Carousel
                    {...baseOptions}
                    data={govPayData}
                    renderItem={(item: CarouselRenderItemInfo<GovPayCardModel>) => (
                        <Card key={item.item.icon}
                            style={styles.card}
                            onPress={() => { }}
                        >
                            <Avatar.Icon icon={item.item.icon ? item.item.icon : 'lightbulb'} size={36} style={{ alignSelf: 'center', marginTop: 30, marginBottom: 10 }} />
                            <Card.Content>
                                <Paragraph numberOfLines={1} style={{ alignSelf: 'center', fontWeight: 'bold', fontSize: 15 }}>{item.item.title}</Paragraph>
                            </Card.Content>
                        </Card>
                    )}
                    autoPlay={true}
                    loop={true}
                    width={250}
                    autoPlayInterval={2000}
                    withAnimation={{ type: 'timing', config: {} }}
                />
            </View>
            <FloatingActionButton />
        </BaseScreen>
    );
}

const styles = StyleSheet.create({
    card: {
        position: 'absolute',
        top: 340,
        backgroundColor: '#ffffff',
        width: '95%',

        height: 'auto',
        marginHorizontal: 5,
        ...shadowStyle
    }
});
export default HomeScreen;
