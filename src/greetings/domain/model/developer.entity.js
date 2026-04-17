export class Developer {
    #firstname;
    #lastname;

    constructor(firstname, lastname) {
        this.#firstname = firstname?.trim() || "";
        this.#lastname = lastname?.trim() || "";
    }

    get firstName() { return this.#firstName; }
    get lastName() { return this.#lastName; }
    get fullName(){
        return this.#firstName && this.#lastName
            ? `${this.#firstName} ${this.#lastName}`.trim()
            : "Unknown";
    }
}