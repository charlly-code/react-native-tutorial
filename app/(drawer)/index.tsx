import BlogCard from '@/components/BlogCard';
import { Header } from '@/components/Header';
import { fetchBlogArticles } from '@/services/api';
import { useEffect, useState } from 'react';
import { FlatList, Text, View } from 'react-native';

export default function HomeScreen() {
  const [data_article, set_data_article] = useState<any[]>([]);
  const categories = ['React Native', 'React Guards', 'React Authentication', 'React Basics', 'React Advanced'];

  async function loadArticles() {
    const articles: any = await fetchBlogArticles();
    set_data_article(articles);
  }
  useEffect(() => {
    console.log('Data article:');
    loadArticles();
    console.log('Data article:', data_article);
  }, []);

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <View>
        <Header />
        <FlatList
          data={data_article}
          horizontal
          showsHorizontalScrollIndicator={false}
          ItemSeparatorComponent={() => <View style={{ width: 12 }} />}
          keyExtractor={(item) => item.id.toString()}
          // ListHeaderComponent={()=> }
          renderItem={({ item }) => 
          <View>
            <BlogCard blog={item} navigation={undefined} />
           
          </View>
          }
          // ListFooterComponent={() => 
             
          // }
          >
        </FlatList>
        <View>
          <Text>For You</Text>
        </View>
      </View>
    </View>
  );
}


