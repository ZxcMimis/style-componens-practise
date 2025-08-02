
import './App.css';
import { Button } from './componens/button';
import { ButtonLotery } from './componens/button';


function App() {
  return (
    <div>
    <article>
      <img src="https://yasensvit.ua/uploads/recipes/prev/6384b279a98d9.jpg" alt="#" />
      <h2>Рецепт приготування млинців</h2>
      <p>
        Блины на воде — настоящая находка для современной
        хозяйки: быстро готовятся из доступных ингредиентов,
        которые почти всегда есть на кухне.
        Еще один огромный плюс блинчиков на воде
        — нейтральный вкус.
        Блюдо станет идеальной основой для разных
        начинок — от меда и варенья, до фарша или
        грибов. Для тех, кто пристально следит за
        фигурой, у нас тоже есть хорошая новость:
        калорийность блинов на воде гораздо ниже,
        чем на молоке.
      </p>
      <Button type='button'>дізнатися більше</Button>
    </article>
      <form>
    <label> <input type="text" required name='user-name' placeholder='ведіть імя' /></label>
    <Button type='submite'>надіслати</Button>
  </form>

  <section>
    <ButtonLotery>Лоторея</ButtonLotery>
  </section>
  </div>
  );
}

export default App;
