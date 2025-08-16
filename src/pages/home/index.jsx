import styles from './styles.module.css'

 function Home(){
  return (
    <div className={styles.wrap}>
      <section className={styles.hero}>
        <p className={styles.kicker}>Welcome!</p>
        <h1 className={styles.title}>Your Mini Blog in Programming</h1>
        <p className={styles.desc}>Open "Blog List", choose an entry and check out the details.</p>
      </section>
    </div>
  )
}
export default Home;