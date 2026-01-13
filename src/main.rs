fn main() {
    let current_dir = std::env::current_dir().unwrap();

    let start = std::time::Instant::now();
    let schema_path = current_dir.join("./dictionary-term-bank-v3-schema.json");
    let instance_path = current_dir.join("./term_bank_1.json");
    let schema_string = std::fs::read_to_string(schema_path).unwrap();
    let instance_string = std::fs::read_to_string(instance_path).unwrap();
    println!(
        "Reading schema and instance files took {:?}",
        start.elapsed()
    );

    let start = std::time::Instant::now();
    let schema: serde_json::Value = serde_json::from_str(&schema_string).unwrap();
    let instance: serde_json::Value = serde_json::from_str(&instance_string).unwrap();
    let instance = instance.as_array().unwrap();
    println!(
        "Parsing schema and instance JSONs took {:?}",
        start.elapsed()
    );

    let start = std::time::Instant::now();
    let validator = jsonschema::validator_for(&schema).unwrap();
    for (progress, item) in instance.iter().enumerate() {
        let item = serde_json::json!([item]);
        let ok = validator.validate(&item);
        println!("{} -- {:?} -- {}", progress, start.elapsed(), ok.is_ok());
    }
    println!("Validating JSONs took {:?}", start.elapsed());
}
