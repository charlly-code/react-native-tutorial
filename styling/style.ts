import { Dimensions, StyleSheet } from "react-native";

const screenWidth = Dimensions.get('window').width;
const cardWidth = screenWidth / 1.2;
export const styles = StyleSheet.create({
  categoryContainer: {
    paddingLeft: 20,
    marginLeft: 10,
    fontSize: 12,
    paddingRight: 20,
    paddingTop: 10,
    paddingBottom: 10,
    backgroundColor: '#ffffff',
    borderRadius: 8,
    zIndex: 1,
    position: 'absolute',
    left: 10,   
    marginTop: 10,
  },
    blogImage: {
        width: cardWidth, 
        height: 300,
        borderRadius: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 }
    },
    blogCardContainer: {
        width: cardWidth,
        borderRadius: 10,
    },
    blogContentContainer: {
        marginTop: -80,
        paddingHorizontal: 10,
        paddingBottom: 10,
    }, 
    authorContainer: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
    },
    overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(10,10,10,0.5)', // simulate reduced brightness
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 }
  },
    authorName: {
        fontSize: 15,
        color: 'white',
        fontWeight: 'bold',
    },
    blogTitle: {
        fontSize: 18,
        color: 'white',
        fontWeight: 400,
    },

    
});