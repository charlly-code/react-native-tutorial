import { styles } from "@/styling/style";
import { Image, Linking, Text, TouchableOpacity, View } from "react-native";
// import { Brightness } from 'react-native-color-matrix-image-filters';

const BlogCard = ({ blog, navigation }: any) => {
  
  return (
    <View style={styles.blogCardContainer}>
      <View style={styles.categoryContainer}>
        <Text>{blog.category}</Text>
      </View>
      <TouchableOpacity onPress={() => Linking.openURL(blog.url)}>
        {/* <Brightness amount={-0.5}> */}
        {/* <Image source={blog.image} style={styles.blogImage} /> */}
        <Image source={{ uri: blog.image }} style={styles.blogImage} />
        <View style={styles.overlay} />
        {/* </Brightness> */}
      </TouchableOpacity>
      <View style={styles.blogContentContainer}>
        <TouchableOpacity style={styles.authorContainer} onPress={() => Linking.openURL(blog.url)}>
          <View style={{ marginRight: 10 }}>
            <Image source={require('../assets/profile-pic.webp')} style={{ width: 30, height: 30, borderRadius: '100%' }} />
          </View>
          <View>
            <Text style={styles.authorName}>John Doe - Fashion</Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => Linking.openURL(blog.url)}>
          <Text numberOfLines={1} ellipsizeMode="tail" style={styles.blogTitle}>{blog.title}</Text>
        </TouchableOpacity>
        {/* <Text>{blog.description}</Text> */}
      </View>
    </View>
  );
};

export default BlogCard;