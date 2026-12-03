let user = document.querySelector("#user"),
  add = document.querySelector("#add"),
  taskBoard = document.querySelector("#taskBoard"),
  tabs = document.querySelectorAll(".tabs li");

let taskList = []; // 입력한 내용을 배열에 추가
let mode = "all";
let filterList = []; // 진행중, 끝남이면 배열에 넣음
let list = [];

// console.log(Date.now());
add.addEventListener("click", () => {
  //   console.log("add");

  if (user.value.trim() === "") {
    alert("할일 목록을 추가하세요");
    return;
  }

  let task = {
    id: Date.now(), // 일련번호()
    taskContent: user.value,
    isComplete: false,
  };
  //   console.log(task.taskContent);

  taskList.push(task);
  render();
});

// Enter로 목록 추가하기
user.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.isComposing) {
    add.click();
  }
});

// 화면에 출력하는 함수
function render() {
  //   console.log("render");

  // 화면 초기화 ↓↓
  taskBoard.innerHTML = "";

  if (mode == "all") {
    list = taskList;
  } else {
    list = filterList;
  }

  list.forEach((task) => {
    let card = `
    <div class="task">
            <div class="${task.isComplete ? "task-done" : ""}">${task.taskContent}</div>
            <div>
              <button onclick = "complete(${task.id})")"><i class="fa-solid fa-check"></i></button>
              <button onclick = "deleteTask(${task.id})"><i class="fa-solid fa-xmark"></i></button>
            </div>
          </div>
    `;
    taskBoard.innerHTML += card;
  });
}

/*  삭제함수  */
function deleteTask(id) {
  //   console.log("delete");
  //   console.log(id);
  taskList = taskList.filter((task) => {
    return task.id != id;
  });
  //   console.log(taskList);
  //   render();
  filter();
}

/*== 체크함수 ==*/
function complete(id) {
  //   console.log(id);
  taskList.forEach((task) => {
    if (task.id == id) {
      task.isComplete = !task.isComplete;
    }
  });

  //   console.log(taskList);
  //   render();
  filter();
}

/*탭 클릭 */
// console.log(tabs);

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    // console.log(tab);
    // ↓↓ 탭 클릭 시 오랜지색으로 변경
    tabs.forEach((item) => {
      item.classList.remove("on");
    });

    tab.classList.add("on");

    filter(tab);
  });
});

function filter(tab) {
  //   console.log(tab.id);

  //   console.log(tab);
  if (tab) {
    mode = tab.id;
  }

  filterList = [];
  if (mode == "all") {
    // console.log("모두");
    render();
  } else if (mode == "going") {
    // console.log("진행중");
    taskList.forEach((task) => {
      if (task.isComplete == false) {
        filterList.push(task);
      }
    });
    render();
  } else {
    // console.log("끝남");

    taskList.forEach((task) => {
      if (task.isComplete == true) {
        filterList.push(task);
      }
    });
    render();
  }
}
