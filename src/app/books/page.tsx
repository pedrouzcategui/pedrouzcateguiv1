/**
 *
 * ToDos:
 * 1. Define the Book Interface
 * 2. Define a sample of books
 * 3. Create a BookCard component to display each book
 * 4. Map through the sample of books and display them using the BookCard component
 * 5. Style the page to make it visually appealing
 * 6. Add pagination or infinite scroll if the list of books is long
 * 7. Add a search or filter functionality to find books easily
 * 8. Add a "Read More" link to each book that leads to a detailed page about the book
 *
 */

export default function BooksPage() {
  return (
    <div>
      <section>
        <h2>Books</h2>
        <p>
          This is a collection of books I have recently read, I write in-depth
          reviews about them, please check them out!
        </p>
      </section>
      <section>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="bg-primary p-4 rounded-lg shadow-md">
            This is book #1
          </div>
        </div>
      </section>
    </div>
  );
}
