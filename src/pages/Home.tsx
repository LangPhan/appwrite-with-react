import { useState } from "react";
import { useAuth } from "../libs/hooks/useAuth";
import { useIdeas } from "../libs/hooks/useIdeas";

export function Home() {
  const { user, isLoadingUser } =
    useAuth();
  const {
    ideas,
    addIdea,
    removeIdea,
    isIdeasLoading,
    isIdeasPending,
  } = useIdeas();

  const [title, setTitle] =
    useState("");
  const [description, setDescription] =
    useState("");

  const handleSubmit = async () => {
    if (!user) {
      return;
    }

    try {
      await addIdea({
        userId: user.$id,
        title,
        description,
      });
      setTitle("");
      setDescription("");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="page-grid">
      {/* Show the submit form to logged in users. */}
      {isLoadingUser ? (
        <section className="card">
          <p>Loading user...</p>
        </section>
      ) : user ? (
        <section className="card">
          <h2>Submit Idea</h2>
          <form className="idea-form">
            <input
              type="text"
              placeholder="Title"
              value={title}
              onChange={(event) => {
                setTitle(
                  event.target.value,
                );
              }}
            />
            <textarea
              placeholder="Description"
              value={description}
              onChange={(event) => {
                setDescription(
                  event.target.value,
                );
              }}
            />
            <button
              className="btn btn-primary"
              type="button"
              onClick={handleSubmit}
              disabled={isIdeasPending}
            >
              Submit
            </button>
          </form>
        </section>
      ) : (
        <section className="card">
          <p>
            Please login to submit an
            idea.
          </p>
        </section>
      )}
      <section className="card">
        <h2>Latest Ideas</h2>
        {isIdeasLoading ? (
          <p>Loading ideas...</p>
        ) : ideas.length === 0 ? (
          <p>No ideas yet. Be first.</p>
        ) : (
          <ul className="ideas-list">
            {ideas.map((idea) => (
              <li
                key={idea.$id}
                className="idea-item"
              >
                <strong className="idea-title">
                  {idea.title}
                </strong>
                <p className="idea-desc">
                  {idea.description}
                </p>
                {/* Show the remove button to idea owner. */}
                {user &&
                  user.$id ===
                    idea.userId && (
                    <button
                      className="btn btn-danger"
                      type="button"
                      onClick={() =>
                        removeIdea(
                          idea.$id,
                        )
                      }
                      disabled={
                        isIdeasPending
                      }
                    >
                      Remove
                    </button>
                  )}
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
