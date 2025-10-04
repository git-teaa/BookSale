<template>
  <section>
    <CarouselWidget :items="carouselItems" height="700px"></CarouselWidget>
  </section>
  <section class="my-5" style="margin-bottom: 200px !important;">
    <div class="container">
      <SectionHeader title="Ana sayfa" text="Ana Text" />
      <div class="row">
        <div class="col-md-4">
          <div class="list-group">
            <button href="" class="list-group-item list-group-item-action"
              :class="{ active: selectedFilter === 'latest' }" @click="selectFilter('latest')">
              Latest Books
            </button>
            <button href="" class="list-group-item list-group-item-action"
              :class="{ active: selectedFilter === 'best' }" @click="selectFilter('best')">
              Best Ratings
            </button>
          </div>
        </div>
        <div class="col-md-8">
          <div v-if="isLoading" class="d-flex justify-content-center">
            <div class="spinner-border" role="status">
              <span class="visually-hidden">Loading...</span>
            </div>
          </div>
          <div class="accordion">
            <div class="accordion-item" v-for="(book, index) in filteredBooks" :key="index">
              <h2 class="accordion-header">
                <button class="accordion-button" :class="{ 'collapsed': index !== openAccordionIndex }" type="button"
                  @click="accordionAction(index)">
                  <strong>{{ book.title }} --- {{ book.author }}</strong>
                </button>
              </h2>
              <div class="accordion-collapse collapse" :class="{ 'show': index === openAccordionIndex }">
                <div class="accordion-body">
                  <div class="row">
                    <div class="col-md-4">
                      <img :src="book.imageAnimal" alt="Not picture" class="img-fluid">
                    </div>
                    <div class="col-md-8 d-flex flex-column justify-content-center">
                      <p>{{ book.description }}</p>
                      <div class="badge bg-dark align-self-start">
                        {{ book.rating }}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  <section class="py-5" style="background-color: #f5f6f9">
    <div class="container">
      <SectionHeader title="Latest Comments" text="We declare long prop names using camelCase because this avoids" />

      <div class="row d-flex justify-content-center">
        <div class="col-md-6" v-for="comment in prepareFourComments" :key="comment._id">
          <div class="card mb-3">
            <div class="card-body">
              <div class="d-flex flex-start align-items-center">
                <img class="rounded-circle shadow-1-strong me-3" src="../assets/images/tea_garden.jpg" alt="avatar" width="60"
                  height="60" />
                <div>
                  <h6 class="fw-bold text-primary mb-1"> {{ comment.title }} </h6>
                  <p class="text-muted small mb-0">
                     {{ comment.postedBy.username }}  -  {{ comment.createdAt }} 
                  </p>
                </div>
              </div>

              <p class="mt-3 mb-4 pb-2">
                 {{ comment.content }} 
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import CarouselWidget from '@/components/widgets/CarouselWidget.vue';
import img_01 from '../assets/images/img_01.jpg';
import img_02 from '../assets/images/img_02.jpg';
import img_03 from '../assets/images/img_03.jpg';
import img_04 from '../assets/images/img_04.jpg';
import img_05 from '../assets/images/img_05.png';
import SectionHeader from '@/components/SectionHeader.vue';
import { useBookStore } from '@/stores/bookStore';
import { useCommentStore } from '@/stores/commentStore';
import { mapState } from 'pinia';

export default {
  name: "HomeView",
  data() {
    return {
      selectedFilter: 'latest',
      openAccordionIndex: 0,
      carouselItems: [
        {
          imageUrl: img_01,
          title: "Çay",
          subtitle: "İçecek",
          description: "Türk kültürünün ayrılmaz bir parçası olan çay, günün her saatinde tüketilen popüler bir içecektir. Genellikle tavşan kanı olarak tabir edilen demli ve sıcak haliyle, ince belli cam bardaklarda servis edilir. Kahvaltıdan akşam oturmalarına kadar misafirperverliğin ve sosyalleşmenin önemli bir simgesidir. Türkiye'de çay, çoğunlukla Rize ve çevresindeki Doğu Karadeniz Bölgesi'nde yetiştirilir. Demleme usulüyle hazırlanan Türk çayı, 2022 yılında Azerbaycan ile birlikte UNESCO Somut Olmayan Kültürel Miras listesine dahil edilmiştir.",
        },
        {
          imageUrl: img_02,
          title: "Kahve",
          subtitle: "İçecek",
          description: "Türk kahvesi, kendine has pişirme yöntemi, sunumu ve kültürel önemiyle dünya çapında bilinir. İnce çekilmiş kahve çekirdeklerinin cezvede su ve isteğe bağlı olarak şekerle birlikte yavaşça pişirilmesiyle hazırlanır. Köpüklü ve telveli olarak küçük fincanlarda ikram edilir. Türk kahvesi, dost meclislerinin, sohbetlerin ve misafir ağırlamanın vazgeçilmezidir. Aynı zamanda kız isteme gibi geleneksel törenlerde de önemli bir yere sahiptir ve kahve falı bakma geleneği de oldukça yaygındır.",
        },
        {
          imageUrl: img_03,
          title: "Kebap",
          subtitle: "Etli Yemek",
          description: "Kebap, genellikle mangalda veya odun fırınında pişirilen et yemeklerine verilen genel bir isimdir. Türk mutfağının en sevilen ve tanınan yemeklerinden biridir. Kuzu veya dana etinin terbiye edilip şişe geçirilerek veya kıyma halinde hazırlanarak pişirilmesiyle yapılır. Adana kebap, Urfa kebap, İskender kebap, döner kebap gibi pek çok çeşidi bulunan kebap, farklı yörelerde kendine özgü lezzetlerle sunulur. Yanında genellikle közlenmiş sebzeler, pilav veya lavaş ekmeği ile servis edilir.",
        },
        {
          imageUrl: img_04,
          title: "Sütlaç",
          subtitle: "Tatlı",
          description: "Türk mutfağının en geleneksel ve sevilen tatlılarından biri olan sütlaç, ana malzemeleri süt, pirinç ve şeker olan bir çeşit sütlü tatlıdır. Adı sütlü aş kelimesinden gelir. Hem sade olarak tencerede pişirilip kaselerde soğuk servis edilebilir hem de üzeri nar gibi kızarana kadar fırınlanabilir (fırın sütlaç). Özellikle Karadeniz Bölgesi'nde yapılan ve Hamsiköy sütlacı olarak bilinen türü meşhurdur. Hafif ve lezzetli olması nedeniyle sıkça tercih edilen bir tatlıdır.",
        },
        {
          imageUrl: img_05,
          title: "Güveç",
          subtitle: "Ana Yemek",
          description: `Güveç, tek bir yöreye ait olmaktan ziyade, Türkiye'nin birçok bölgesinde farklı tariflerle yapılan bir yemektir. Özellikle Kayseri, Sivas, Çorum, Kütahya (Gediz), Aydın, Afyon, Konya, Balıkesir (Bigadiç) ve Beypazarı gibi bölgelerde güveç yemekleri oldukça yaygındır.Hatta bazı yörelerin kendine özgü, tescillenmiş güveç çeşitleri bulunmaktadır. Örneğin, Afyon'un Emirdağ Güveci coğrafi işaret almış bir lezzettir ve kuzu etiyle yapılan sulu bir yemektir. Dolayısıyla güveç, zengin Türk mutfağının farklı coğrafyalarında kendine özgü yorumlar katılarak hazırlanan sevilen bir yemektir diyebiliriz.`,
        }
      ]
    }
  },
  components: {
    CarouselWidget,
    SectionHeader
  },
  methods: {
    selectFilter(filter) {
      if (this.selectedFilter != filter) {
        this.openAccordionIndex = 0;
        this.toggleState = false;
      }
      this.selectedFilter = filter;
    },
    accordionAction(indexParam) {
      if (this.openAccordionIndex == indexParam) {
        this.openAccordionIndex = -1;
      } else {
        this.openAccordionIndex = indexParam;
      }
    }
  },
  created() {

  },
  computed: {
    ...mapState(useBookStore, ['books', 'isLoading', 'latestFourBooks', 'bestRatingsFourBooks']),
    ...mapState(useCommentStore, ['comments']),
    filteredBooks() {
      const copiedBooks = [...this.books]; //Value type atama (Doğrudan this.books olarak atasaydık copiedBooksta bir elementi değiştirdiğimizde ana değişken (this.books) da değişecekti)
      if (this.selectedFilter === 'latest') {
        return this.latestFourBooks;
      } else if (this.selectedFilter === 'best') {
        return this.bestRatingsFourBooks;
      }
    },
    prepareFourComments() {
      const latestFourComments = this.comments.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 4);

      return latestFourComments.map(comment => {
        const correctRespondingBook = this.books.find(
          book => book._id === comment.book
        );

        if (correctRespondingBook) {
          return {
            ...comment,
            title: correctRespondingBook.title
          }
        }

        return comment;
      });
    }
  }
}
</script>

<style scoped>
.list-group-item.active {
  background-color: var(--primary-color);
  border-color: var(--primary-color);
}

.accordion-button {
  color: var(--primary-color);
}

.accordion-button:not(.collapsed) {
  background-color: var(--secondary-color);
  color: aliceblue;
}

.accordion-button:focus {
  outline: none;
  box-shadow: none;
}
</style>

<!-- https://youtu.be/nWyVG3yCw6Q?list=PL-Hkw4CrSVq-YPIgQtuLS3Lx1S-z9Sy_S&t=813 -->