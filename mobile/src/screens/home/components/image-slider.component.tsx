import React from 'react';
import { Dimensions, StyleSheet, View } from 'react-native';
import Carousel from 'react-native-reanimated-carousel';
import { Image } from 'react-native';

const { width } = Dimensions.get('window');

const ImageSlider = () => {
    const images = [
        require('../../../../assets/images/ifp_image.webp'),
        require('../../../../assets/images/ifp_logo2.jpeg'),
        require('../../../../assets/images/jubilee-2.webp'),
        require('../../../../assets/images/IFP-1.jpg'),
    ];

    return (
        <View style={styles.carouselContainer}>
            <Carousel
                loop
                width={width - 32}
                height={280}
                autoPlay
                autoPlayInterval={4000}
                data={images}
                scrollAnimationDuration={800}
                mode="parallax"
                modeConfig={{
                    parallaxScrollingScale: 0.9,
                    parallaxScrollingOffset: 50,
                }}
                renderItem={({ item }) => (
                    <View style={styles.imageWrapper}>
                        <Image
                            source={item}
                            style={styles.image}
                            resizeMode="cover"
                        />
                    </View>
                )}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    carouselContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 16,
    },
    image: {
        width: '100%',
        height: 280,
        borderRadius: 16,
    },
    imageWrapper: {
        marginHorizontal: 4,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 4,
    },
});

export default ImageSlider; 