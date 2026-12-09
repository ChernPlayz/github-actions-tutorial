import * as core from "@actions/core"
import * as exec from "@actions/exec"
import * as github from "@actions/github"

function execute() {
  core.notice("Hello, World!");
}

execute();