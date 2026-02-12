import tkinter as tk

def open_degree_chat():
    chat = tk.Toplevel()
    chat.title("HeavenShare – Degree Chat")
    chat.geometry("600x500")
    chat.configure(bg="#020617")

    # Title
    title = tk.Label(
        chat,
        text="HeavenShare AI – Degree Mode",
        font=("Segoe UI", 18, "bold"),
        fg="cyan",
        bg="#020617"
    )
    title.pack(pady=10)

    # Chat display
    chat_box = tk.Text(
        chat,
        height=20,
        width=70,
        bg="#020617",
        fg="white",
        font=("Segoe UI", 11),
        wrap="word"
    )
    chat_box.pack(pady=10)
    chat_box.insert(tk.END, "🤖 HeavenShare AI: Hello! Ask me anything.\n\n")
    chat_box.config(state="disabled")

    # Input box
    user_input = tk.Entry(
        chat,
        width=50,
        font=("Segoe UI", 12)
    )
    user_input.pack(side="left", padx=10, pady=10)

    # Send function
    def send_message():
        msg = user_input.get()
        if msg.strip() == "":
            return

        chat_box.config(state="normal")
        chat_box.insert(tk.END, f"🧑 You: {msg}\n")
        chat_box.insert(tk.END, "🤖 HeavenShare AI: I received your question.\n\n")
        chat_box.config(state="disabled")
        user_input.delete(0, tk.END)

    # Send button
    send_btn = tk.Button(
        chat,
        text="Send",
        font=("Segoe UI", 12),
        bg="#1e40af",
        fg="white",
        command=send_message
    )
    send_btn.pack(side="left", padx=5, pady=10)