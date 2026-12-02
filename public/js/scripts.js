const authorLinks = document.querySelectorAll(".author-link");

authorLinks.forEach(function (link) {
  link.addEventListener("click", getAuthorInfo);
});

async function getAuthorInfo(event) {
  event.preventDefault();

  const modalElement = document.querySelector("#authorModal");
  const myModal = new bootstrap.Modal(modalElement);

  myModal.show();

  const authorId = this.id;

  const response = await fetch(`/api/author/${authorId}`);
  const authorData = await response.json();
  const author = authorData[0];

  document.querySelector("#authorInfo").innerHTML = `
    <p><strong>Name:</strong> ${author.firstName} ${author.lastName}</p>
    <p><strong>Date of birth:</strong> ${author.dob}</p>
    <p><strong>Date of death:</strong> ${author.dod ?? "Still living"}</p>
    <p><strong>Sex:</strong> ${author.sex}</p>
    <p><strong>Profession:</strong> ${author.profession}</p>
    <p><strong>Country:</strong> ${author.country}</p>
    <p><strong>Biography:</strong> ${author.biography}</p>
  `;
}