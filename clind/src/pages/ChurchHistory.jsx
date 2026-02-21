import { LoadingBox } from '../component/LoadingBox';
import { useLoading } from '../hook/useLoading';
export const ChurchHistory = () => {
   const loading = useLoading();
    return (
        loading ? <section className="sec-history my-5">
            <div className="home-staff-link">
                <ul>
                    <li><a href="#">Home</a></li>
                    <i class="fa-sharp fa-solid fa-chevron-right"></i>
                    <li><a href="#">Church History</a></li>
                </ul>
            </div>
            <h3 class="text-center py-5 display-3 text-uppercase mb-0">Minitries History</h3>
            <article>
                <div class="history-sec">
                    <a href=""><img
                        src="https://www.probewise.com/demo/wise-church/wp-content/uploads/2016/09/coffee-fellowship.jpg"
                        alt="" /></a>
                    <p className="border-0 ">Many people would ask why WordPress is the best content management platform for a
                        blog/site. But there is no need to ask that question because in reality, WordPress is the best
                        content management software for all niche. Back to our topic, why would you choose WordPress? It is
                        because free, flexible, dynamic, many themes to choose from and so on. There’s a lot more to say
                        about WordPress but we should direct it to the point. WordPress in two words is free and powerful.
                        It is free as freedom, and it is powerful with different features you can choose from. Features
                        which is very useful for your site and will suffice your needs.</p>
                </div>
            </article>
            <p class="border-0 text-center">Before we begin let us look to its elements. You should know how it looks like
                in terms of typography and its site elements. The right thing to do is to consider its headings, text ali
                gnment, blockquote, tabular design and so on. And by the way, this is a paragraph that is in right order,
                meaning it is positioned right. Next thing that you should see is its headings.</p>
            <p class="border-0 text-center pb-5">
                Headings should be nicely be designed which users can see that it is appropriate to its paragraph and will
                not look messy. In the example below you should see this theme’s heading from H1 to H6 as well as its
                preformatted styling. And by the way, this paragraph is aligned center as you can see to it.</p>
            <article>
                <div class="history-sec">
                    <p class="border-0 p-0 pe-4">Image are meant to be attractive to the visitors because it gives visitors
                        an idea about the article content of your blog or page. It should be on its proper alignments and
                        not to destruct the contents of the paragraph so that it is on its standard. The following images
                        are styling based on its alignment for the contents of the paragraph. It should look well as you can
                        see below. Other images also has its label or description to find a brief information about it. You
                        should see that the image is aligned on the right. Its says that it is all about blueberry
                        harvesting which is one of the healthiest fruit you could eat. Why? It is because blueberries helps
                        lower the total amount of cholesterol in the blood and decrease the risk of heart disease. Eat
                        blueberries, and stay healthy.</p>
                    <a href=""><img
                        src="https://www.probewise.com/demo/wise-church/wp-content/uploads/2016/09/coffee-fellowship.jpg"
                        alt="" /></a>

                </div>
            </article>
        </section> : <LoadingBox />
    )
}
